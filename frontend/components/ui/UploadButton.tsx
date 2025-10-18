"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, FileText, CheckCircle } from "lucide-react";

interface UploadButtonProps {
  onFileUpload: (file: File) => void;
  acceptedTypes?: string;
  className?: string;
}

export function UploadButton({
  onFileUpload,
  acceptedTypes = ".csv,.json",
  className,
}: UploadButtonProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    onFileUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <Card
      className={`border-2 border-dashed transition-colors ${
        isDragOver
          ? "border-primary bg-primary/5"
          : "border-muted-foreground/25"
      } ${className}`}
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
    >
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4">
          {uploadedFile ? (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="h-8 w-8" />
              <div className="text-center">
                <p className="font-semibold">File uploaded successfully!</p>
                <p className="text-sm text-muted-foreground">
                  {uploadedFile.name}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center space-x-2">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="text-center">
                <p className="font-semibold">Upload your expense file</p>
                <p className="text-sm text-muted-foreground">
                  Drag and drop or click to select
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Supported formats: {acceptedTypes}
                </p>
              </div>
            </>
          )}

          <input
            type="file"
            accept={acceptedTypes}
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
          />

          <Button asChild variant="outline">
            <label htmlFor="file-upload" className="cursor-pointer">
              {uploadedFile ? "Upload Another File" : "Choose File"}
            </label>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
