"use client";

import { useEffect, useState } from "react";
import qrcode from "qrcode-generator";

/** QR code de l'adresse du site, calculé dans le navigateur */
export default function QrCode() {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    const qr = qrcode(0, "M");
    qr.addData(window.location.origin + "/");
    qr.make();
    setSvg(qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }));
  }, []);

  return <div className="qr" aria-label="QR code de la carte" dangerouslySetInnerHTML={{ __html: svg }} />;
}
