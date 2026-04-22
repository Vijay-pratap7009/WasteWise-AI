"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Camera,
  CheckCircle,
  Image as ImageIcon,
  MapPin,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_SIZE_BYTES,
} from "@/lib/constants";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export function UploadForm() {
  const router = useRouter();
  const { submitReport, isLoading, error, user, token } = useAppStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [lat, setLat] = useState("");
  const [lng, setLng] = useState("");
  const [address, setAddress] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = api.getToken();
    if (!user && !token && !storedToken) {
      router.replace("/auth");
    }
  }, [router, token, user]);

  useEffect(() => {
    if (!success) {
      return;
    }

    const redirectTimer = window.setTimeout(() => {
      router.push("/dashboard");
    }, 2000);

    return () => window.clearTimeout(redirectTimer);
  }, [router, success]);

  const handleFile = useCallback((selectedFile: File) => {
    setFileError(null);

    if (!ACCEPTED_IMAGE_TYPES.includes(selectedFile.type)) {
      setFileError("Upload a JPEG, PNG, WEBP, or GIF image.");
      return;
    }

    if (selectedFile.size > MAX_IMAGE_SIZE_BYTES) {
      setFileError("Image must be 10MB or smaller.");
      return;
    }

    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(selectedFile);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const selectedFile = e.dataTransfer.files[0];
      if (selectedFile) {
        handleFile(selectedFile);
      }
    },
    [handleFile]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      return;
    }

    const submitted = await submitReport(
      file,
      lat ? Number.parseFloat(lat) : undefined,
      lng ? Number.parseFloat(lng) : undefined,
      address || undefined
    );

    if (submitted) {
      setSuccess(true);
    }
  };

  const removeFile = () => {
    setFile(null);
    setPreview(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (!user && !token) {
    return null;
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Report <span className="gradient-text">Waste</span>
            </h1>
            <p className="text-slate-400">
              Upload a photo of waste in your area to report it
            </p>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Report Submitted!</h2>
                <p className="text-slate-400">Redirecting to dashboard...</p>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0 }}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="w-5 h-5 text-primary" />
                      Upload Waste Photo
                    </CardTitle>
                    <CardDescription>
                      Drag and drop an image or click to browse
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {!preview ? (
                        <div
                          onDrop={onDrop}
                          onDragOver={onDragOver}
                          onDragLeave={onDragLeave}
                          onClick={() => fileInputRef.current?.click()}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              fileInputRef.current?.click();
                            }
                          }}
                          role="button"
                          tabIndex={0}
                          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
                            isDragging
                              ? "dropzone-active border-primary"
                              : "border-surface-lighter hover:border-primary/50"
                          }`}
                        >
                          <Upload className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                          <p className="text-slate-400 mb-2">
                            <span className="text-primary font-medium">
                              Click to upload
                            </span>{" "}
                            or drag and drop
                          </p>
                          <p className="text-sm text-slate-500">
                            PNG, JPG, WEBP, GIF up to 10MB
                          </p>
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={(e) => {
                              const selectedFile = e.target.files?.[0];
                              if (selectedFile) {
                                handleFile(selectedFile);
                              }
                            }}
                            className="hidden"
                          />
                        </div>
                      ) : (
                        <div className="relative rounded-xl overflow-hidden border border-white/10 h-64">
                          <Image
                            src={preview}
                            alt="Preview"
                            fill
                            sizes="(min-width: 768px) 672px, 100vw"
                            className="object-cover"
                            unoptimized
                          />
                          <button
                            type="button"
                            onClick={removeFile}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/80 backdrop-blur flex items-center justify-center text-white hover:bg-danger transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface/80 backdrop-blur text-sm text-white max-w-[calc(100%-1.5rem)]">
                            <ImageIcon className="w-4 h-4 text-primary shrink-0" />
                            <span className="truncate">{file?.name}</span>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label
                            htmlFor="lat"
                            className="text-sm font-medium text-slate-300 flex items-center gap-1"
                          >
                            <MapPin className="w-3 h-3" /> Latitude
                          </label>
                          <Input
                            id="lat"
                            placeholder="e.g. 28.6139"
                            value={lat}
                            onChange={(e) => setLat(e.target.value)}
                            type="number"
                            step="any"
                          />
                        </div>
                        <div className="space-y-2">
                          <label
                            htmlFor="lng"
                            className="text-sm font-medium text-slate-300 flex items-center gap-1"
                          >
                            <MapPin className="w-3 h-3" /> Longitude
                          </label>
                          <Input
                            id="lng"
                            placeholder="e.g. 77.2090"
                            value={lng}
                            onChange={(e) => setLng(e.target.value)}
                            type="number"
                            step="any"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="address"
                          className="text-sm font-medium text-slate-300"
                        >
                          Address
                        </label>
                        <Input
                          id="address"
                          placeholder="Approximate address or landmark"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                      </div>

                      {(fileError || error) && (
                        <div className="flex items-center gap-2 text-sm text-danger bg-danger/10 border border-danger/20 rounded-lg px-3 py-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          {fileError || error}
                        </div>
                      )}

                      <Button
                        type="submit"
                        className="w-full gap-2"
                        size="lg"
                        disabled={!file || isLoading}
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Upload className="w-4 h-4" />
                            Submit Report
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
