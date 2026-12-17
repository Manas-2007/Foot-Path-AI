
import { useEffect, useState } from "react";
import FootPathDashboard from "./components/main";
import "./App.css";
export default function App() {
  const [theme, setTheme] = useState("dark");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");

  // Clean up image preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  // Handle image selection and validation
  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;

    const allowedTypes = ["image/jpeg", "image/png"];
    const maxSize = 15 * 1024 * 1024;

    if (!allowedTypes.includes(selectedFile.type)) {
      setMessage("Please select a JPG, JPEG or PNG image.");
      return;
    }

    if (selectedFile.size > maxSize) {
      setMessage("The image must be smaller than 15 MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    const image = new Image();

    image.onload = () => {
      if (
        image.naturalWidth < 100 ||
        image.naturalHeight < 100
      ) {
        URL.revokeObjectURL(imageUrl);

        setMessage(
          "Please choose an image with dimensions of at least 100 × 100 pixels."
        );
        return;
      }

      setFile(selectedFile);
      setPreview(imageUrl);
      setMessage("");
    };

    image.onerror = () => {
      URL.revokeObjectURL(imageUrl);
      setMessage(
        "This image could not be opened. Please try another file."
      );
    };

    image.src = imageUrl;
  };

  // Remove uploaded image
  const handleRemove = () => {
    setFile(null);
    setPreview("");
    setMessage("");
  };

  // Handle analysis button
  const handleAnalyze = () => {
    if (!file) {
      setMessage("Please upload a footpath image first.");
      return;
    }

    setMessage(
      "Image validated. Real analysis will be available after the verified FastAPI model endpoint is connected."
    );
  };

  return (
    <FootPathDashboard
      theme={theme}
      onToggleTheme={() =>
        setTheme((current) =>
          current === "dark" ? "light" : "dark"
        )
      }
      file={file}
      preview={preview}
      message={message}
      onFileChange={handleFileChange}
      onRemove={handleRemove}
      onAnalyze={handleAnalyze}
    />
  );
}
