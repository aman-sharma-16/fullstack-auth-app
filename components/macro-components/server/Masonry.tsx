import image1 from "@/public/images/dark.jpg";
import image2 from "@/public/images/stars.webp";
import image3 from "@/public/images/20230820.jpg";
import image4 from "@/public/images/20230913.jpg";
import image5 from "@/public/images/20230917.jpg";
import image6 from "@/public/images/20230817.jpg";
import Image from "next/image";

const Masonry = () => {
  const boxes = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30,
  ];
  const images = [
    image1.src,
    image2.src,
    image3.src,
    image4.src,
    image5.src,
    image6.src,
  ];
  const gridRowValue = (value: number) => {
    switch (value % 4) {
      case 0:
        return "span 15";
      case 1:
        return "span 18";
      case 2:
        return "span 9";
      case 3:
        return "span 13";
    }
  };
  return (
    <div
      className="h-screen w-screen grid gap-4 mx-auto mt-[60px] md:mt-16 px-3 md:px-4"
      style={{
        gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))",
        gridTemplateRows: "masonry",
      }}
    >
      {boxes.map((box) => (
        <div
          key={box}
          className="rounded-lg flex flex-col items-center p-2 relative"
          style={{
            gridRow: `${gridRowValue(box)}`,
          }}
        >
          <Image
            src={images[box % 6]}
            fill
            alt="image"
            className="rounded-lg border-white border-2"
          />
        </div>
      ))}
    </div>
  );
};

export default Masonry;
