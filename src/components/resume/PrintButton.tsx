"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary">
      Save as PDF or print
    </button>
  );
}
