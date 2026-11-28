const RULERS = [
  {
    name: "Thước 52.2 cm (Thông Thủy - Cửa, Cửa sổ)",
    length: 52.2,
    cungs: [
      { name: "Quý Nhân", good: true, desc: "Gia đạo bình an, gặp người trợ giúp, công việc hanh thông." },
      { name: "Hiểm Họa", good: false, desc: "Dễ gặp trắc trở, hao tổn sức khỏe và tài lộc." },
      { name: "Thiên Tai", good: false, desc: "Bất ổn tinh thần, dễ phát sinh sự cố ngoài ý muốn." },
      { name: "Thiên Tài", good: true, desc: "Thuận lợi tài chính, phúc lộc và may mắn." },
      { name: "Nhân Lộc", good: true, desc: "Sự nghiệp vững vàng, con cái hiếu thuận." },
      { name: "Cô Độc", good: false, desc: "Thiếu hòa khí, dễ cô lập hoặc hao tài." },
      { name: "Thiên Tặc", good: false, desc: "Dễ gặp rắc rối pháp lý, mất mát tài sản." },
      { name: "Tể Tướng", good: true, desc: "Đại cát, thăng tiến công danh và quý nhân phù trợ." }
    ]
  },
  {
    name: "Thước 42.9 cm (Dương Trạch - Bếp, Bệ, Giường)",
    length: 42.9,
    cungs: [
      { name: "Tài", good: true, desc: "Tài lộc dồi dào, kinh doanh thuận lợi." },
      { name: "Bệnh", good: false, desc: "Ảnh hưởng sức khỏe và sự nghỉ ngơi." },
      { name: "Ly", good: false, desc: "Dễ chia rẽ tình cảm, bất hòa gia đình." },
      { name: "Nghĩa", good: true, desc: "Cát lợi, gia đình hòa thuận, chính trực." },
      { name: "Quan", good: true, desc: "Thuận đường công danh, chức vị vững chắc." },
      { name: "Kiếp", good: false, desc: "Gặp trở ngại, hao tổn công sức." },
      { name: "Hại", good: false, desc: "Dễ bị tiểu nhân quấy phá, bất an." },
      { name: "Bản", good: true, desc: "Cội nguồn vững chãi, bình an và thịnh vượng." }
    ]
  },
  {
    name: "Thước 38.8 cm (Âm Phần - Bàn thờ, Tủ thờ)",
    length: 38.8,
    cungs: [
      { name: "Đinh", good: true, desc: "Phúc đức, con cháu đông đủ, hưng vượng." },
      { name: "Hại", good: false, desc: "Bất lợi cho hòa khí và tài vận." },
      { name: "Vượng", good: true, desc: "Thịnh vượng, cát tường, phúc lộc song toàn." },
      { name: "Khổ", good: false, desc: "Lo âu, vất vả, thiếu thanh tịnh." },
      { name: "Nghĩa", good: true, desc: "Đại cát, gia đạo an hòa, giữ vững nề nếp." },
      { name: "Quan", good: true, desc: "Công danh sáng lạn, giàu sang." },
      { name: "Tử", good: false, desc: "Cung xấu, nên tránh khi đóng bàn thờ." },
      { name: "Thất", good: false, desc: "Hao tán, mất mát." },
      { name: "Tài", good: true, desc: "Tài lộc sung túc, gia đình ấm no." },
      { name: "Đức", good: true, desc: "Phúc đức bền lâu, bình an." }
    ]
  }
];

function evaluateRuler(cm, ruler) {
  const pos = ((cm % ruler.length) + ruler.length) % ruler.length;
  const idx = Math.min(
    ruler.cungs.length - 1,
    Math.floor((pos / ruler.length) * ruler.cungs.length)
  );
  return ruler.cungs[idx];
}

function renderResults() {
  const input = document.getElementById("dimensionInput");
  const grid = document.getElementById("resultsGrid");
  const value = parseFloat(input.value);

  if (isNaN(value) || value <= 0) {
    grid.innerHTML = "<p>Vui lòng nhập kích thước lớn hơn 0 cm.</p>";
    return;
  }

  grid.innerHTML = RULERS.map((ruler) => {
    const cung = evaluateRuler(value, ruler);
    const statusClass = cung.good ? "good" : "bad";
    const statusLabel = cung.good ? "CUNG TỐT (CÁT)" : "CUNG XẤU (NÊN TRÁNH)";
    return `
      <div class="ruler-card ${statusClass}">
        <div class="ruler-title">${ruler.name}</div>
        <div class="ruler-cung">${cung.name} &mdash; ${statusLabel}</div>
        <p class="ruler-meaning">${cung.desc}</p>
      </div>
    `;
  }).join("");
}

document.getElementById("checkBtn").addEventListener("click", renderResults);
document.getElementById("dimensionInput").addEventListener("input", renderResults);
renderResults();
