import { Button } from "antd";
import * as htmlToImage from "html-to-image";

const Capturar = () => {
  const capturar = async () => {
    const node = document.getElementById("pantalla-captura");

    if (!node) return;

    try {
      const dataUrl = await htmlToImage.toPng(node, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = "captura.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Error al capturar:", error);
    }
  };

  return (
    <Button type="primary" onClick={capturar}>
      Capturar pantalla
    </Button>
  );
};

export default Capturar;
