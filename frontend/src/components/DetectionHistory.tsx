
/*import { useEffect, useState } from "react";
import { History, Trash2, Leaf, CalendarDays, Activity } from "lucide-react";

type HistoryItem = {
  id: number;
  predicted_disease: string;
  confidence: number;
  date: string;
};

const STORAGE_KEY = "krishi_detection_history";

export default function DetectionHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setHistory(saved ? JSON.parse(saved) : []);
    } catch {
      setHistory([]);
    }
  };

  const clearHistory = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all detection history?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <section className="mx-auto w-full max-w-4xl rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <History className="text-green-700" size={25} />
            <h2 className="text-2xl font-bold text-slate-900">
              Detection History
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Your previous crop disease scans
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
          <Leaf className="mx-auto mb-3 text-slate-400" size={42} />
          <h3 className="font-semibold text-slate-700">
            No Detection History Yet
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Your successful crop scans will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-700">
                  <Leaf size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {item.predicted_disease.replaceAll("_", " ")}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <CalendarDays size={14} />
                    {formatDate(item.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                <Activity size={17} />
                {Number(item.confidence).toFixed(2)}% Confidence
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-5 text-xs text-slate-400">
        History is currently saved in this browser on this device.
      </p>
    </section>
  );
}*/



/*
import { useEffect, useState } from "react";
import {
  History,
  Trash2,
  Leaf,
  CalendarDays,
  Activity,
  RefreshCw,
} from "lucide-react";

type HistoryItem = {
  id: number;
  predicted_disease: string;
  confidence: number;
  date: string;
};

const STORAGE_KEY = "krishi_detection_history";

export default function DetectionHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];

      setHistory(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("History loading error:", error);
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();

    // Refresh when browser tab becomes active
    const handleFocus = () => loadHistory();

    // Refresh when another tab updates localStorage
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        loadHistory();
      }
    };

    window.addEventListener("focus", handleFocus);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const clearHistory = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all detection history?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  };

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Date unavailable";

    return parsedDate.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <section className="mx-auto w-full max-w-4xl rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <History className="text-green-700" size={25} />
            <h2 className="text-2xl font-bold text-slate-900">
              Detection History
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Your previous crop disease scans ({history.length})
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={loadHistory}
            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <Trash2 size={16} />
              Clear History
            </button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
          <Leaf className="mx-auto mb-3 text-slate-400" size={42} />

          <h3 className="font-semibold text-slate-700">
            No Detection History Yet
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your successful crop scans will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-700">
                  <Leaf size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {String(item.predicted_disease || "Unknown")
                      .replaceAll("_", " ")
                      .replace("Tomato ", "")}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <CalendarDays size={14} />
                    {formatDate(item.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                <Activity size={17} />
                {Number(item.confidence).toFixed(2)}% Confidence
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="mt-5 text-xs text-slate-400">
        History is saved in this browser on this device.
      </p>
    </section>
  );
}
*/


/*

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  History,
  Trash2,
  Leaf,
  CalendarDays,
  Activity,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

type HistoryItem = {
  id: number;
  predicted_disease: string;
  confidence: number;
  date: string;
};

const STORAGE_KEY = "krishi_detection_history";

export default function DetectionHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const navigate = useNavigate();

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      setHistory(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("History loading error:", error);
      setHistory([]);
    }
  };

  useEffect(() => {
    loadHistory();

    const handleFocus = () => loadHistory();

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) loadHistory();
    };

    window.addEventListener("focus", handleFocus);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const openDetection = (item: HistoryItem) => {
    navigate("/detect", {
      state: {
        previousDetection: item,
      },
    });
  };

  const clearHistory = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete all detection history?"
    );

    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  };

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Date unavailable";

    return parsedDate.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <section className="mx-auto w-full max-w-4xl rounded-2xl bg-white p-5 shadow-sm sm:p-7">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <History className="text-green-700" size={25} />
            <h2 className="text-2xl font-bold text-slate-900">
              Detection History
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Your previous crop disease scans ({history.length})
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={loadHistory}
            className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          {history.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <Trash2 size={16} />
              Clear History
            </button>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
          <Leaf className="mx-auto mb-3 text-slate-400" size={42} />

          <h3 className="font-semibold text-slate-700">
            No Detection History Yet
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Your successful crop scans will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openDetection(item)}
              className="flex w-full flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 text-left transition hover:border-green-400 hover:bg-green-50/50 focus:outline-none focus:ring-2 focus:ring-green-500 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-700">
                  <Leaf size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {String(item.predicted_disease || "Unknown")
                      .replaceAll("_", " ")
                      .replace("Tomato ", "")}
                  </h3>

                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                    <CalendarDays size={14} />
                    {formatDate(item.date)}
                  </p>

                  <p className="mt-2 text-xs font-medium text-green-700">
                    Open Previous Detection
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                  <Activity size={17} />
                  {Number(item.confidence).toFixed(2)}% Confidence
                </div>

                <ArrowRight size={18} className="text-green-700" />
              </div>
            </button>
          ))}
        </div>
      )}

      <p className="mt-5 text-xs text-slate-400">
        History is saved in this browser on this device.
      </p>
    </section>
  );
}

*/



/*import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  Trash2,
  History,
  Leaf,
  ChevronRight,
  CalendarDays,
  AlertCircle,
} from "lucide-react";

type PredictionResult = {
  success: boolean;
  predicted_disease: string;
  confidence: number;
  top_predictions?: Array<{
    disease: string;
    confidence: number;
  }>;
  [key: string]: any;
};

type HistoryItem = {
  id: number;
  predicted_disease: string;
  confidence: number;
  date: string;
  result?: PredictionResult;
};

const HISTORY_KEY = "krishi_detection_history";

export default function DetectionHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(() => {
    try {
      const savedHistory = localStorage.getItem(HISTORY_KEY);
      const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

      setHistory(Array.isArray(parsedHistory) ? parsedHistory : []);
    } catch (error) {
      console.error("History loading error:", error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();

    const handleStorageChange = () => loadHistory();
    const handleFocus = () => loadHistory();

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [loadHistory]);

  const clearHistory = () => {
    if (history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all detection history?"
    );

    if (!confirmed) return;

    localStorage.removeItem(HISTORY_KEY);
    setHistory([]);
  };

  const openDetection = (item: HistoryItem) => {
    if (!item.result?.predicted_disease) {
      window.alert(
        "This older history entry contains only summary data. New detections can be reopened with full details."
      );
      return;
    }

    navigate("/detect", {
      state: {
        previousDetection: item,
      },
    });
  };

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft size={18} />
            Back Home
          </button>

          <div className="flex gap-2">
            <button
              onClick={loadHistory}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={clearHistory}
              disabled={history.length === 0}
              className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={16} />
              Clear
            </button>
          </div>
        </div>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <History size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Detection History
              </h1>
              <p className="text-sm text-slate-500">
                Your previous crop disease detection records
              </p>
            </div>
          </div>

          <p className="text-sm font-medium text-slate-600">
            Total detections: {history.length}
          </p>
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            Loading history...
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Leaf size={42} className="mx-auto mb-4 text-green-600" />

            <h2 className="mb-2 text-lg font-semibold text-slate-800">
              No Detection History
            </h2>

            <p className="mb-5 text-sm text-slate-500">
              Your successful crop disease scans will appear here.
            </p>

            <button
              onClick={() => navigate("/detect")}
              className="rounded-lg bg-green-600 px-5 py-2.5 font-medium text-white hover:bg-green-700"
            >
              Start New Detection
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => {
              const canReopen = Boolean(
                item.result?.predicted_disease
              );

              return (
                <button
                  key={item.id}
                  onClick={() => openDetection(item)}
                  className="group w-full rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-green-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="rounded-xl bg-green-50 p-3 text-green-700">
                        <Leaf size={24} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words font-semibold text-slate-900">
                          {item.predicted_disease
                            ?.replaceAll("_", " ")
                            ?.replace("Tomato ", "") ||
                            "Unknown Disease"}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                          <span className="font-medium text-green-700">
                            Confidence:{" "}
                            {typeof item.confidence === "number"
                              ? `${item.confidence.toFixed(2)}%`
                              : "N/A"}
                          </span>

                          <span className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            {formatDate(item.date)}
                          </span>
                        </div>

                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                          {canReopen ? (
                            <>
                              <Leaf size={13} />
                              Click to reopen full detection result
                            </>
                          ) : (
                            <>
                              <AlertCircle size={13} />
                              Summary only — full result unavailable
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      size={22}
                      className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-green-600"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          History is currently stored in this browser on this device.
        </p>
      </div>
    </div>
  );
}
*/



import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  RefreshCw,
  Trash2,
  History,
  Leaf,
  ChevronRight,
  CalendarDays,
  AlertCircle,
} from "lucide-react";

type PredictionResult = {
  success: boolean;
  predicted_disease: string;
  confidence: number;
  top_predictions?: Array<{
    disease: string;
    confidence: number;
  }>;
  [key: string]: any;
};

type HistoryItem = {
  id: number;
  predicted_disease: string;
  confidence: number;
  date: string;
  result?: PredictionResult;
};

const HISTORY_KEY = "krishi_detection_history";

export default function DetectionHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(() => {
    try {
      const savedHistory = localStorage.getItem(HISTORY_KEY);
      const parsedHistory = savedHistory ? JSON.parse(savedHistory) : [];

      setHistory(Array.isArray(parsedHistory) ? parsedHistory : []);
    } catch (error) {
      console.error("History loading error:", error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();

    const handleStorageChange = () => loadHistory();
    const handleFocus = () => loadHistory();

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [loadHistory]);

  const clearHistory = () => {
    if (history.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete all detection history?"
    );

    if (!confirmed) return;

    localStorage.removeItem(HISTORY_KEY);
    setHistory([]);
  };

  const openDetection = (item: HistoryItem) => {
    if (!item.result?.predicted_disease) {
      window.alert(
        "This older history entry contains only summary data. New detections can be reopened with full details."
      );
      return;
    }

    navigate("/detect", {
      state: {
        previousDetection: item,
      },
    });
  };

  const formatDate = (date: string) => {
    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft size={18} />
            Back Home
          </button>

          <div className="flex gap-2">
            <button
              onClick={loadHistory}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={clearHistory}
              disabled={history.length === 0}
              className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={16} />
              Clear
            </button>
          </div>
        </div>

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <History size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Detection History
              </h1>
              <p className="text-sm text-slate-500">
                Your previous crop disease detection records
              </p>
            </div>
          </div>

          <p className="text-sm font-medium text-slate-600">
            Total detections: {history.length}
          </p>
        </div>

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            Loading history...
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Leaf size={42} className="mx-auto mb-4 text-green-600" />

            <h2 className="mb-2 text-lg font-semibold text-slate-800">
              No Detection History
            </h2>

            <p className="mb-5 text-sm text-slate-500">
              Your successful crop disease scans will appear here.
            </p>

            <button
              onClick={() => navigate("/detect")}
              className="rounded-lg bg-green-600 px-5 py-2.5 font-medium text-white hover:bg-green-700"
            >
              Start New Detection
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => {
              const canReopen = Boolean(
                item.result?.predicted_disease
              );

              return (
                <button
                  key={item.id}
                  onClick={() => openDetection(item)}
                  className="group w-full rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-green-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="rounded-xl bg-green-50 p-3 text-green-700">
                        <Leaf size={24} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words font-semibold text-slate-900">
                          {item.predicted_disease
                            ?.replaceAll("_", " ")
                            ?.replace("Tomato ", "") ||
                            "Unknown Disease"}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-500">
                          <span className="font-medium text-green-700">
                            Confidence:{" "}
                            {typeof item.confidence === "number"
                              ? `${item.confidence.toFixed(2)}%`
                              : "N/A"}
                          </span>

                          <span className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            {formatDate(item.date)}
                          </span>
                        </div>

                        <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                          {canReopen ? (
                            <>
                              <Leaf size={13} />
                              Click to reopen full detection result
                            </>
                          ) : (
                            <>
                              <AlertCircle size={13} />
                              Summary only — full result unavailable
                            </>
                          )}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      size={22}
                      className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-green-600"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-400">
          History is currently stored in this browser on this device.
        </p>
      </div>
    </div>
  );
}
