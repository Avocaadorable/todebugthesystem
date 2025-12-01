const names = [
  "Grace Hopper",
  "Frances Allen",
  "Mary Allen Wilkes",
  "Kateryna Yushchenko",
  "Ada Lovelace",
  "Radia Perlman",
  "Karen Spärck Jones",
  "Evelyn Berezin",
  "Katherine Johnson",
  "Dorothy Vaughan",
  "Mary Jackson",
  "Kay McNulty",
  "Betty Jennings",
  "Betty Snyder",
  "Marlyn Meltzer",
  "Ruth Teitelbaum",
  "Frances Bilas",
  "Margaret Hamilton",
  "Hedy Lamarr",
  "Erna Schneider Hoover",
  "Annie Easley",
  "Jean E. Sammet",
  "Lois Haibt",
  "Lynn Conway",
  "Sister Mary Kenneth Keller",
  "Phyllis Fox",
  "Adele Goldberg",
  "Barbara Liskov",
  "Shafi Goldwasser",
  "Lenore Blum",
  "Beatrice Worsley",
  "Grethe Sørensen",
  "Elsie Shutt",
  "Joan Ball",
  "Carol Shaw",
  "Susan Kare",
  "Carla Meninsky",
  "Jean Bartik",
  "Marlyn Wescoff",
  "Marjorie Daggett",
  "Stephanie \"Steve\" Shirley",
  "Julia Lermontova",
  "Mary Tsingou",
  "Claudia \"C.J.\" Johnson",
  "Rózsa Péter",
  "Mildred Koss",
  "Elizabeth \"Jake\" Feinler",
  "Ingeborg Hochmair",
  "Evi Nemeth"
];

const sky = document.getElementById("sky");

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

// 自动生成维基百科链接
function wikiURL(name) {
  const encoded = encodeURIComponent(name.replace(/"/g, ""));
  return `https://en.wikipedia.org/wiki/${encoded}`;
}

// 创建名字元素
names.forEach((name) => {
  const orbit = document.createElement("div");
  orbit.className = "name-orbit";

  const top = rand(5, 90);
  const left = rand(5, 90);
  orbit.style.top = top + "vh";
  orbit.style.left = left + "vw";

  const dx = rand(-14, 14).toFixed(2) + "vw";
  const dy = rand(-10, 10).toFixed(2) + "vh";
  orbit.style.setProperty("--dx", dx);
  orbit.style.setProperty("--dy", dy);

  const duration = rand(8, 16).toFixed(1) + "s";
  const delay = rand(-8, 0).toFixed(1) + "s";
  orbit.style.setProperty("--duration", duration);
  orbit.style.setProperty("--delay", delay);

  const span = document.createElement("span");
  span.className = "name-label";
  span.textContent = name;

  // ★ 点击 → scale 累积变大 → 超过阈值跳转 Wikipedia
  span.addEventListener("click", () => {
    let currentScale = parseFloat(span.getAttribute("data-scale")) || 1;
    let newScale = currentScale + 0.25;

    span.setAttribute("data-scale", newScale);
    span.style.transform = `scale(${newScale})`;

    span.style.textShadow = `
      0 0 ${6 + newScale * 3}px rgba(255,255,255,0.9),
      0 0 ${12 + newScale * 4}px rgba(255,255,255,0.8)
    `;

    if (newScale >= 3.5) {
      window.open(wikiURL(name), "_blank");
    }
  });

  orbit.appendChild(span);
  sky.appendChild(orbit);
});

document.addEventListener('DOMContentLoaded', () => {
    const blue = document.getElementById('blueScreen');
    const index = document.getElementById('indexScreen');
    const input = document.getElementById('debugInput');
    const error = document.getElementById('codeError');
  
    const backButton = document.getElementById('backButton');
    const infoButton = document.getElementById('infoButton');
    const infoPanel = document.getElementById('infoPanel');
  
    /* ------- 蓝屏：输入代码解锁 ------- */
  
    const REQUIRED = '<h1>debug the system</h1>';
  
    if (input) {
      function tryUnlock() {
        const value = input.value;
        const normalized = value.trim();
  
        if (normalized === REQUIRED.trim()) {
          if (error) error.style.display = 'none';
          if (blue) {
            blue.style.transition = 'opacity 0.6s ease';
            blue.style.opacity = '0';
          }
  
          setTimeout(() => {
            if (blue) blue.style.display = 'none';
            if (index) index.style.display = 'block';
          }, 600);
        } else {
          if (error) error.style.display = 'block';
        }
      }
  
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          tryUnlock();
        }
      });
  
      input.focus();
    }
  
    /* ------- 第二页：BACK 按钮 ------- */
  
    if (backButton && blue && index) {
      backButton.addEventListener('click', () => {
        // 回到第一页：隐藏 index，重新显示蓝屏
        index.style.display = 'none';
        blue.style.display = 'flex';
        blue.style.opacity = '1';
  
        // 再次把焦点给输入框（重新输入）
        if (input) {
          input.value = '';
          if (error) error.style.display = 'none';
          input.focus();
        }
      });
    }
  
    /* ------- 第二页：? 展开 / 收起说明 ------- */
  
    if (infoButton && infoPanel) {
      infoButton.addEventListener('click', () => {
        const visible = infoPanel.style.display === 'block';
        infoPanel.style.display = visible ? 'none' : 'block';
      });
    }
  });
  