import { useState } from "react";

// การ์ดเมนู 1 ใบ รับข้อมูลผ่าน props แล้วจำยอดหัวใจของตัวเองด้วย state
function MenuCard({ name, price, img }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="bg-white border border-brand-200 p-3 text-center">
      <img src={`/images/${img}`} alt={name} className="w-full aspect-square object-cover" />
      <h3 className="font-bold mt-2">{name}</h3>
      <p className="text-brand-700">{price} บาท</p>
      <button
        type="button"
        onClick={() => setLikes(likes + 1)}
        className="mt-2 border border-brand-600 text-brand-700 px-3 py-1 hover:bg-brand-50 cursor-pointer"
      >
        ❤️ {likes}
      </button>
    </article>
  );
}

export default MenuCard;
