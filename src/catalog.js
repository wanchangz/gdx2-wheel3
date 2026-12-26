export const groups = [
  {
    "key": "axle",
    "id": "E07",
    "roles": [
      "shaft",
      "end"
    ],
    "label": "主轴",
    "color": "#9daebc",
    "count": "1 根",
    "note": "沿侧视方向展开，观察主轴穿过轮毂内孔的关系。"
  },
  {
    "key": "hub",
    "id": "E07",
    "roles": [
      "hub",
      "collar"
    ],
    "label": "轮毂与轴环",
    "color": "#485361",
    "count": "1 组",
    "note": "深色轮毂两端的轴环随轮毂一起后移，露出主轴。"
  },
  {
    "key": "plates",
    "id": "E08",
    "roles": [
      "plate",
      "trim",
      "studs"
    ],
    "label": "前后轮板",
    "color": "#69758F",
    "count": "2 片",
    "note": "两片轮板沿轴线分开。透过观察窗可辨认模盒中线和两边的隔板。"
  },
  {
    "key": "dividers",
    "id": "E08",
    "roles": [
      "divider"
    ],
    "label": "工位隔板",
    "color": "#2b646b",
    "count": "8 块",
    "note": "隔板均分相邻工位的 45° 夹角，与两侧的模盒中线各相差 22.5°。"
  },
  {
    "key": "pockets",
    "id": "E44",
    "roles": [
      "pocket",
      "caps"
    ],
    "label": "模盒",
    "color": "#b8c7d0",
    "count": "8 组",
    "note": "两侧壁和底座形成开口朝外的凹槽。选一个工位单独查看，旋转到背面观察支脚。"
  },
  {
    "key": "tool",
    "id": "E44",
    "roles": [
      "pad"
    ],
    "label": "双侧整边片",
    "color": "#C37945",
    "count": "8 对",
    "note": "每个模盒内设前后两片。播放时观察 03 工位的轴向靠近与退回。"
  },
  {
    "key": "fixture",
    "id": "E44",
    "roles": [
      "stop"
    ],
    "label": "边缘定位块",
    "color": "#596a79",
    "count": "8 对",
    "note": "两块短挡肩位于模盒外端两侧，为整边片提供位置参照。"
  },
  {
    "key": "load",
    "id": "DEMO",
    "roles": [
      "sample"
    ],
    "label": "铝箔包",
    "color": "#cfdae8",
    "count": "1 件",
    "note": "示例包体位于两片整边片之间。观察 03 工位的停歇与两面靠近。"
  }
];

const phases = ["接包", "导入", "整边", "松开", "送出", "回程", "回程", "待接"];
const loaded = new Set([1]);
export function stationInfo(n) {
  const angle = (180 - 45 * (n - 1) + 360) % 360;
  const rest = loaded.has(n) ? '示例中，这个模盒内放有物料。' : '示例中，这个模盒为空。';
  return {
    label:String(n).padStart(2,'0') + ' · ' + phases[n-1],
    angle, note:rest + '工位编号表示固定方向。模盒随轮顺时针转过 45° 后到达下一工位。',
  };
}
