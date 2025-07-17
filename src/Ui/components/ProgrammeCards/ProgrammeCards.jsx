import { useState } from "react";
import CardImg from '../../../../public/programme-img.png'

const programmes = [
  {
    name: "امريكا",
    img: CardImg, // replace with your image path
  },
  {
    name: "السويد و ايسلندا 2024",
    img: CardImg,
  },
  {
    name: "السويد و ايسلندا 2024",
    img: CardImg,
  },
  {
    name: "السويد و ايسلندا 2024",
    img: CardImg,
  },
  {
    name: "السويد و ايسلندا 2024",
    img: CardImg,
  },
  {
    name: "السويد و ايسلندا 2024",
    img: CardImg,
  },
  {
    name: "السويد و ايسلندا 2024",
    img: CardImg,
  },
];

export default function ProgrammeCards() {
  const [selected, setSelected] = useState (null);

  return (
    <div className="flex gap-4 overflow-x-auto p-4">
      {programmes.map((prog, idx) => (
        <div
          key={idx}
          onClick={() => setSelected(prog.name)}
          className={`min-w-[540px]  cursor-pointer rounded-[28.51px]  border-2 transition",
            selected === prog.name ? "border-blue-500" : "border-transparent`}
        >
          <div >
            <img src={prog.img} alt={prog.name}  />
          </div>
          <div >{prog.name}</div>
        </div>
      ))}
    </div>
  );
}
