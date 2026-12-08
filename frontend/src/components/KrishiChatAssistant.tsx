
//import React, { useState } from "react";
//import { ... } from "react";
import { useState } from "react";
//import React from "react";
import { Link } from "react-router-dom";
//import { ArrowLeft, Send, Sprout, Loader2 } from "lucide-react";
import {
  ArrowLeft,
  Send,
  Sprout,
  Loader2,
  ImagePlus,
  Camera,
  X,
} from "lucide-react";

type ChatResponse = {
  reply: string;
  suggestedQuestions?: string[];
};

// type Message = {
//   role: "user" | "assistant";
//   content: string;
// };
type Message = {
  role: "user" | "assistant";
  content: string;
  image?: string;
};

export default function KrishiChatAssistance() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [imageBase64, setImageBase64] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [imageMimeType, setImageMimeType] = useState("");


  const handleImageSelect = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
     setError("Please select a valid image.");
     return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setError("Image size must be less than 4 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1];

      setImageBase64(base64);
      setImagePreview(result);
      setImageMimeType(file.type);
      setError("");
    }  

     reader.readAsDataURL(file);
  };
  const sendMessage = async (text: string) => {
    //const question = text.trim();
    const question = text.trim() || (imageBase64 ? "Please analyze this crop image." : "");
    if (!question || loading) return;

    //setMessages((prev) => [...prev, { role: "user", content: question }]);
     setMessages((prev) => [...prev,
     {
       role: "user",
       content: question,
       image: imagePreview || undefined,
     },
   ]);
    const updatedMessages = [...messages, { role: "user" as const, content: question },];
    setMessage("");
    setImageBase64("");
    setImagePreview("");
    setImageMimeType("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        //"http://localhost:8080/api/chat/message",
         "https://ai-krishi-mitra-3.onrender.com/api/chat/message",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: question,
              language,
                history: updatedMessages.map((item) => ({
                  role: item.role,
                   text: item.content,
                })),
              imageBase64: imageBase64 || null,
              imageMimeType: imageMimeType || null,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data: ChatResponse = await response.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(
        "Unable to connect to the chat service. Please check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-emerald-800 text-white px-5 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 hover:text-emerald-200">
          <ArrowLeft size={20} />
          <span>{language === "en" ? "Home" : "होम"}</span>
        </Link>

        <div className="flex items-center gap-2 font-semibold">
          <Sprout size={22} />
          AI Krishi Mitra
        </div>

        <button
          onClick={() => setLanguage(language === "en" ? "hi" : "en")}
          className="rounded-lg border border-white/40 px-3 py-1 text-sm"
        >
          {language === "en" ? "हिन्दी" : "English"}
        </button>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-6">
        <div className="mb-5">
          <h1 className="text-2xl font-bold text-slate-800">
            {language === "en" ? "Agriculture Chat Assistant" : "कृषि चैट सहायक"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {language === "en"
              ? "Ask questions about crops, diseases, and farming."
              : "फसलों, रोगों और खेती से जुड़े सवाल पूछें।"}
          </p>
        </div>

        <section className="flex flex-1 flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex-1 space-y-4">
            {messages.length === 0 && (
              <div className="rounded-xl bg-emerald-50 p-5 text-center text-emerald-900">
                <Sprout className="mx-auto mb-2" size={32} />
                <p className="font-semibold">
                  {language === "en"
                    ? "Welcome to AI Krishi Mitra!"
                    : "AI Krishi Mitra में आपका स्वागत है!"}
                </p>
                <p className="mt-1 text-sm">
                  {language === "en"
                    ? "How can I help with your farming questions?"
                    : "मैं खेती से जुड़े आपके सवालों में कैसे मदद कर सकता हूँ?"}
                </p>
              </div>
            )}

            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${
                    item.role === "user"
                      ? "bg-emerald-700 text-white"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {/* {item.content} */}
                  {item.image && (
                     <img
                       src={item.image}
                       alt="Uploaded crop"
                       className="mb-2 max-h-48 w-auto max-w-full rounded-xl object-cover"
                     />
                   )}

                   {item.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Loader2 className="animate-spin" size={18} />
                {language === "en" ? "Thinking..." : "जवाब तैयार हो रहा है..."}
              </div>
            )}

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>
          {/* Image Upload and Camera */}
          <div className="space-y-3 border-t border-slate-100 pt-3">

            <div className="flex flex-wrap gap-3">
              {/* Gallery Upload */}
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-600 px-4 py-2 text-sm text-emerald-700 hover:bg-emerald-50">
                <ImagePlus size={18} />
                Gallery
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) =>
                    handleImageSelect(event.target.files?.[0])
                  }
                />
              </label>

              {/* Camera Capture */}
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-600 px-4 py-2 text-sm text-emerald-700 hover:bg-emerald-50">
                <Camera size={18} />
                Camera
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(event) =>
                    handleImageSelect(event.target.files?.[0])
                  }
                />
              </label>
            </div>

            {/* Image Preview */}
            {imagePreview && (
              <div className="relative w-fit">
                <img
                  src={imagePreview}
                  alt="Selected crop"
                  className="h-28 w-28 rounded-xl border border-slate-200 object-cover"
                />

                <button
                  type="button"
                  onClick={() => {
                    setImageBase64("");
                    setImagePreview("");
                    setImageMimeType("");
                  }}
                  className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white"
                  aria-label="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
            )}

          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage(message);
            }}
            className="flex gap-2 border-t border-slate-100 pt-4"
          >
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={
                language === "en"
                  ? "Ask your farming question..."
                  : "खेती से जुड़ा सवाल पूछें..."
              }
              className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-emerald-600"
            />
            <button
              type="submit"
              //disabled={loading || !message.trim()}
              disabled={loading || (!message.trim() && !imageBase64)}
              className="flex items-center justify-center rounded-xl bg-emerald-700 px-4 text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </section>

        <p className="mt-3 text-center text-xs text-slate-500">
          {language === "en"
            ? "AI-generated guidance. Verify important farming decisions with a qualified agricultural expert."
            : "यह AI द्वारा दी गई सलाह है। महत्वपूर्ण कृषि निर्णय विशेषज्ञ से सत्यापित करें।"}
        </p>
      </main>
    </div>
  );
}
