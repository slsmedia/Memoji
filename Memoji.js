    const memojiStyle = document.createElement("style");
    memojiStyle.textContent = `
      .memoji {
        width: 12px;
        display: inline;
        margin: 0;
        padding: 0;
        vertical-align: -4px;
      }
    `;
    document.head.appendChild(memojiStyle);

    document.querySelectorAll("memoji-oface").forEach((oFace) => {
      oFace.innerHTML = `
        <svg class="memoji" xmlns="http://www.w3.org/2000/svg" viewBox="184 250 184 250">
  <circle cx="273" cy="354" r="92" fill="#f2c94c" />
  <ellipse cx="209" cy="356" rx="25" ry="56" fill="#fff" />
  <ellipse cx="337" cy="356" rx="25" ry="56" fill="#fff" />
  <ellipse cx="273" cy="366" rx="34" ry="58" />
  <ellipse cx="201" cy="356" rx="10" ry="24" />
  <ellipse cx="345" cy="356" rx="10" ry="24" />
</svg>
      `;
    });
    document.querySelectorAll("memoji-hface").forEach((hFace) => {
      hFace.innerHTML = `
        <svg class="memoji" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 184">
  <g transform="translate(-329, -317)">
    <circle cx="421" cy="409" r="92" fill="#f2c94c" />
    <path d="M444.33334,432.91667c0,12.88664 -10.44669,23.33333 -23.33333,23.33333c-12.88664,0 -23.33333,-10.44669 -23.33333,-23.33333z" fill="#0c0c0c" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M469.83601,406.248c0.00022,-0.00101 0.00044,-0.00201 0.00067,-0.00302c-6.08768,0.37098 -11.39418,3.63385 -14.56335,8.43245c-2.5837,-4.33918 -4.27332,-11.53474 -4.27332,-19.67743c0,-13.25484 4.47715,-24 10,-24c5.52285,0 10,10.74516 10,24c0,4.06446 -0.42097,7.89294 -1.16399,11.248z" fill="#000000" />
    <path d="M371,395c0,-13.25484 4.47715,-24 10,-24c5.52285,0 10,10.74516 10,24c0,8.14269 -1.68962,15.33825 -4.27332,19.67743c-3.16917,-4.79859 -8.47567,-8.06147 -14.56335,-8.43245c0.00023,0.00101 0.00045,0.00201 0.00067,0.00302c-0.74302,-3.35505 -1.16399,-7.18354 -1.16399,-11.248z" fill="#000000" />
  </g>
</svg>
      `;
    });
