import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Document, Page, pdfjs } from "react-pdf";
import { api } from "../api";
import PdfPageWithHighlights from "../components/PdfPageWithHighlights";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.js?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

const UPLOAD_BASE = import.meta.env.VITE_UPLOAD_BASE;

export default function PdfViewer() {
  const { uuid } = useParams();
  const [pdfFile, setPdfFile] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [highlights, setHighlights] = useState([]);
  const [scale, setScale] = useState(1.25);
  const fileUrlRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/pdfs/file/${uuid}`);
        const filename = data.filename;
        const url = `${UPLOAD_BASE}/${filename}`;
        fileUrlRef.current = url;
        setPdfFile(url);

        const r = await api.get(`/highlights/pdf/${uuid}`);
        setHighlights(r.data.items || []);
      } catch (err) {
        console.error("Error loading PDF:", err);
      }
    };
    load();
  }, [uuid]);

  const onSelection = async ({ pageNumber, text, rectPercent }) => {
    try {
      const { data } = await api.post("/highlights", {
        pdfUuid: uuid,
        pageNumber,
        text,
        rectPercent
      });
      setHighlights(prev => [...prev, data.highlight]);
    } catch (err) {
      console.error(err);
      alert("Could not save highlight");
    }
  };

  const removeHighlight = async (id) => {
    if (!confirm("Delete highlight?")) return;
    await api.delete(`/highlights/${id}`);
    setHighlights(prev => prev.filter(h => h._id !== id));
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="px-2 py-1 border rounded">Back</Link>
            <h2 className="text-xl font-semibold">PDF Viewer</h2>
          </div>
          <div className="flex gap-2 items-center">
            <label className="text-sm">Zoom</label>
            <button type="button" onClick={() => setScale(s => Math.max(0.5, s - 0.25))} className="px-2 py-1 border rounded">-</button>
            <div className="px-3">{Math.round(scale * 100)}%</div>
            <button type="button" onClick={() => setScale(s => s + 0.25)} className="px-2 py-1 border rounded">+</button>
          </div>
        </div>

        {!pdfFile && <div>Loading...</div>}

        {pdfFile && (
          <Document
            file={{ url: pdfFile }}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
            onLoadError={(err) => console.error("PDF load error:", err)}
          >
            {Array.from({ length: numPages }, (_, i) => {
              const pageNumber = i + 1;
              const pageHighlights = highlights.filter(h => h.pageNumber === pageNumber);

              return (
                <div key={i} className="mb-6 bg-white p-4 rounded shadow">
                  <div className="mb-2 text-sm text-slate-600">Page {pageNumber}</div>

                  <PdfPageWithHighlights
                    pageNumber={pageNumber}
                    scale={scale}
                    highlights={pageHighlights}
                    onSelection={onSelection}
                  >
                    <Page
                      pageNumber={pageNumber}
                      scale={scale}
                      renderTextLayer={true}
                      renderAnnotationLayer={false}
                    />
                  </PdfPageWithHighlights>

                  {pageHighlights.length > 0 && (
                    <div className="mt-2">
                      <div className="text-sm font-medium">Highlights</div>
                      <ul>
                        {pageHighlights.map(h => (
                          <li key={h._id} className="flex justify-between items-center text-sm border p-2 mt-1 rounded">
                            <div className="truncate max-w-xl">{h.text}</div>
                            <div className="flex gap-2 ml-2">
                              <button
                                type="button"
                                onClick={() => removeHighlight(h._id)}
                                className="px-2 py-1 text-xs border rounded"
                              >
                                Delete
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </Document>
        )}
      </div>
    </div>
  );
}
