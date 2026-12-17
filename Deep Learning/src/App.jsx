
import { useEffect, useRef, useState } from "react";
import FootPathDashboard from "./components/main";
import "./App.css";

// Local backend URL.
// For deployment, this can be changed through VITE_API_BASE_URL.
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

export default function App() {
  // Application theme
  const [theme, setTheme] = useState("dark");

  // Image states
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  // AI analysis states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  // Image request management
  const requestIdRef = useRef(0);
  const analysisRequestIdRef = useRef(0);
  const activePreviewRef = useRef("");
  const pendingPreviewRef = useRef("");

  const MAX_FILE_SIZE = 15 * 1024 * 1024;
  const MIN_IMAGE_DIMENSION = 100;

  const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
  ];

  // Release an object URL safely
  const releasePreview = (url) => {
    if (url) {
      URL.revokeObjectURL(url);
    }
  };

  // Cleanup all image resources on unmount
  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      analysisRequestIdRef.current += 1;

      releasePreview(pendingPreviewRef.current);
      releasePreview(activePreviewRef.current);

      pendingPreviewRef.current = "";
      activePreviewRef.current = "";
    };
  }, []);

  // Handle image selection and validation
  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;

    const requestId = ++requestIdRef.current;

    // Cancel any analysis for the previous image
    analysisRequestIdRef.current += 1;
    setIsAnalyzing(false);

    // Cancel previous pending image
    releasePreview(pendingPreviewRef.current);
    pendingPreviewRef.current = "";

    // Validate file format
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setMessage("Please select a JPG, JPEG or PNG image.");
      setMessageType("error");
      return;
    }

    // Validate file size
    if (selectedFile.size > MAX_FILE_SIZE) {
      setMessage("The image must be smaller than 15 MB.");
      setMessageType("error");
      return;
    }

    // Validate empty files
    if (selectedFile.size === 0) {
      setMessage("The selected image is empty. Please choose another image.");
      setMessageType("error");
      return;
    }

    // Create temporary image URL
    const imageUrl = URL.createObjectURL(selectedFile);

    pendingPreviewRef.current = imageUrl;

    const image = new Image();

    // Successful image loading
    image.onload = () => {
      if (requestId !== requestIdRef.current) {
        releasePreview(imageUrl);
        return;
      }

      // Validate image dimensions
      if (
        image.naturalWidth < MIN_IMAGE_DIMENSION ||
        image.naturalHeight < MIN_IMAGE_DIMENSION
      ) {
        releasePreview(imageUrl);
        pendingPreviewRef.current = "";

        setMessage(
          "Please choose an image with dimensions of at least 100 × 100 pixels."
        );
        setMessageType("error");

        return;
      }

      // Release previous active preview
      releasePreview(activePreviewRef.current);

      // Store new preview
      activePreviewRef.current = imageUrl;
      pendingPreviewRef.current = "";

      // Update application states
      setFile(selectedFile);
      setPreview(imageUrl);
      setAnalysis(null);
      setMessage("");
      setMessageType("info");
    };

    // Image loading error
    image.onerror = () => {
      releasePreview(imageUrl);

      if (requestId === requestIdRef.current) {
        pendingPreviewRef.current = "";

        setMessage(
          "This image could not be opened. Please try another file."
        );
        setMessageType("error");
      }
    };

    image.src = imageUrl;
  };

  // Remove uploaded image
  const handleRemove = () => {
    requestIdRef.current += 1;
    analysisRequestIdRef.current += 1;

    releasePreview(pendingPreviewRef.current);
    releasePreview(activePreviewRef.current);

    pendingPreviewRef.current = "";
    activePreviewRef.current = "";

    setFile(null);
    setPreview("");
    setAnalysis(null);
    setIsAnalyzing(false);
    setMessage("");
    setMessageType("info");
  };

  // Toggle light and dark themes
  const handleToggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  // REAL AI ANALYSIS THROUGH FASTAPI
  const handleAnalyze = async () => {
    if (!file) {
      setMessage("Please upload a footpath image first.");
      setMessageType("error");
      return;
    }

    const analysisId = ++analysisRequestIdRef.current;

    setIsAnalyzing(true);
    setAnalysis(null);
    setMessage("Uploading image and running AI analysis...");
    setMessageType("info");

    try {
      // Prepare multipart form data
      const formData = new FormData();
      formData.append("file", file);

      // Send image to FastAPI
      const response = await fetch(`${API_BASE_URL}/api/analyze`, {
        method: "POST",
        body: formData,
      });

      // Parse API response
      const payload = await response.json().catch(() => null);

      // Handle HTTP errors
      if (!response.ok) {
        const detail =
          payload?.detail ||
          payload?.message ||
          `API request failed (${response.status}).`;

        throw new Error(
          typeof detail === "string"
            ? detail
            : JSON.stringify(detail)
        );
      }

      // Verify expected analysis response
      if (
        payload?.success !== true ||
        !payload?.segmentation ||
        !payload?.scores ||
        !payload?.severity
      ) {
        throw new Error(
          "The API response was incomplete. Please check the backend response."
        );
      }

      // Ignore outdated analysis responses
      if (analysisId !== analysisRequestIdRef.current) {
        return;
      }

      // Store actual AI results
      setAnalysis(payload);

      setMessage("Analysis completed successfully. Results are ready below.");
      setMessageType("success");

      // Scroll to results
      window.requestAnimationFrame(() => {
        document
          .getElementById("analysis")
          ?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
      });

    } catch (error) {
      // Ignore outdated requests
      if (analysisId !== analysisRequestIdRef.current) {
        return;
      }

      console.error("FootPathAI analysis error:", error);

      const isNetworkError = error instanceof TypeError;

      setMessage(
        isNetworkError
          ? `Could not reach the FootPathAI API at ${API_BASE_URL}. Make sure the backend is running and CORS allows this frontend.`
          : error.message || "Analysis failed. Check the backend terminal."
      );

      setMessageType("error");

    } finally {
      if (analysisId === analysisRequestIdRef.current) {
        setIsAnalyzing(false);
      }
    }
  };

  // Download generated PDF assessment report
  const handleDownloadReport = () => {
    const report = analysis?.report;

    if (!report?.data_base64) {
      setMessage("The PDF report is not available for this analysis.");
      setMessageType("error");
      return;
    }

    try {
      const binary = window.atob(report.data_base64);

      const bytes = new Uint8Array(binary.length);

      for (let index = 0; index < binary.length; index += 1) {
        bytes[index] = binary.charCodeAt(index);
      }

      const blob = new Blob(
        [bytes],
        { type: report.media_type || "application/pdf" }
      );

      const downloadUrl = URL.createObjectURL(blob);

      const anchor = document.createElement("a");
      anchor.href = downloadUrl;
      anchor.download = report.filename || "footpathai_report.pdf";

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(downloadUrl);
      }, 1000);

    } catch (error) {
      console.error("PDF download error:", error);

      setMessage("Could not prepare the PDF report for download.");
      setMessageType("error");
    }
  };

  return (
    <FootPathDashboard
      theme={theme}
      onToggleTheme={handleToggleTheme}

      file={file}
      preview={preview}
      message={message}
      messageType={messageType}

      isAnalyzing={isAnalyzing}
      analysis={analysis}

      onFileChange={handleFileChange}
      onRemove={handleRemove}
      onAnalyze={handleAnalyze}
      onDownloadReport={handleDownloadReport}
    />
  );
}
