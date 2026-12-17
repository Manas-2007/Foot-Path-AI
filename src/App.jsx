
import { useEffect, useRef, useState } from "react";
import FootPathDashboard from "./components/main";
import "./App.css";

export default function App() {
  // Application theme
  const [theme, setTheme] = useState("dark");

  // Image states
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  // Image request management
  const requestIdRef = useRef(0);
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
      // Invalidate pending image operations
      requestIdRef.current += 1;

      releasePreview(pendingPreviewRef.current);
      releasePreview(activePreviewRef.current);

      pendingPreviewRef.current = "";
      activePreviewRef.current = "";
    };
  }, []);

  // Handle image selection and validation
  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;

    // Create a new request identifier
    // This prevents older image requests from overwriting newer ones
    const requestId = ++requestIdRef.current;

    // Cancel previous pending image
    releasePreview(pendingPreviewRef.current);
    pendingPreviewRef.current = "";

    // Validate file format
    if (!ALLOWED_TYPES.includes(selectedFile.type)) {
      setMessage("Please select a JPG, JPEG or PNG image.");
      return;
    }

    // Validate file size
    if (selectedFile.size > MAX_FILE_SIZE) {
      setMessage("The image must be smaller than 15 MB.");
      return;
    }

    // Validate empty files
    if (selectedFile.size === 0) {
      setMessage("The selected image is empty. Please choose another image.");
      return;
    }

    // Create temporary image URL
    const imageUrl = URL.createObjectURL(selectedFile);

    pendingPreviewRef.current = imageUrl;

    const image = new Image();

    // Successful image loading
    image.onload = () => {
      // Ignore outdated requests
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
      setMessage("");
    };

    // Image loading error
    image.onerror = () => {
      releasePreview(imageUrl);

      // Only update UI for the latest request
      if (requestId === requestIdRef.current) {
        pendingPreviewRef.current = "";

        setMessage(
          "This image could not be opened. Please try another file."
        );
      }
    };

    image.src = imageUrl;
  };

  // Remove uploaded image
  const handleRemove = () => {
    // Cancel any pending image operations
    requestIdRef.current += 1;

    // Release active and pending resources
    releasePreview(pendingPreviewRef.current);
    releasePreview(activePreviewRef.current);

    pendingPreviewRef.current = "";
    activePreviewRef.current = "";

    // Reset application states
    setFile(null);
    setPreview("");
    setMessage("");
  };

  // Toggle light and dark themes
  const handleToggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  // Temporary analysis handler
  // Real inference will be connected through FastAPI later
  const handleAnalyze = () => {
    if (!file) {
      setMessage("Please upload a footpath image first.");
      return;
    }

    setMessage(
      "Image validated successfully. Connect the verified FastAPI model endpoint to start real analysis."
    );
  };

  return (
    <FootPathDashboard
      theme={theme}
      onToggleTheme={handleToggleTheme}
      file={file}
      preview={preview}
      message={message}
      onFileChange={handleFileChange}
      onRemove={handleRemove}
      onAnalyze={handleAnalyze}
    />
  );
}
