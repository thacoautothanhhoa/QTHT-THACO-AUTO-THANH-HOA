/**
 * Dữ liệu theo dõi & đánh giá thực hiện Kế hoạch Hàng ngày (chốt 19:00) và Hàng tuần (12:00 Thứ Hai)
 * Nguồn:
 * 1) Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx (Sheet: BC NGÀY (HÀNG NGÀY))
 * 2) BC THEO DÕI THỰC HIỆN HÀNG TUẦN NĂM 2026.xlsx
 */
window.PP = window.PP || {};
window.PP.PLANS_TRACKING = {
  dataVersion: '2026-12-29T17:15:55',
  daily: {
    dataVersion: '2026-12-29T17:15:55',
    syncedAt: '29/12/2026 17:15',
    reportDate: '29/12/2026',
    cutoffTime: '19:00',
    sourceFile: 'Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx',
    previousDay: {
      reportDate: '28/12/2026',
      arrays: {
        'Kinh doanh Xe Du lịch': { prevMonthActual: 96, prevContractActual: 142 },
        'Kinh doanh Xe Tải Bus': { prevMonthActual: 28, prevContractActual: 52 },
        'Kinh doanh Xe DL đã QSD': { prevMonthActual: 1, prevContractActual: 1 },
        'Dịch vụ Phụ tùng Du lịch': { prevMonthActual: 4830, prevDvscActual: 1260 },
        'Dịch vụ Phụ tùng Tải Bus': { prevMonthActual: 2202, prevDvscActual: 597 },
      },
    },
    confirmedZeroArrays: [],
    vehicleRows: [
      { id: 'v-kia', group: 'Kinh doanh Xe Du lịch', name: 'KIA', thT10: 27, carryOver: 0, planKhqt: 477, planGdtd: 159, contractTarget: 53, monthTarget: 39, planDkm: 33, dayKhqt: 4, dayGdtd: 0, dayContract: 0, dayActual: 2, dayDkm: 0, cumKhqt: 219, cumGdtd: 48, contractActual: 34, monthActual: 25, cumDkm: 32, remKhqt: 496, remGdtd: 11, backlog: 9, xhdNotDkm: 12 },
      { id: 'v-mazda', group: 'Kinh doanh Xe Du lịch', name: 'MAZDA', thT10: 94, carryOver: 1, planKhqt: 1017, planGdtd: 339, contractTarget: 113, monthTarget: 100, planDkm: 99, dayKhqt: 35, dayGdtd: 1, dayContract: 1, dayActual: 13, dayDkm: 7, cumKhqt: 1073, cumGdtd: 163, contractActual: 104, monthActual: 92, cumDkm: 103, remKhqt: 3147, remGdtd: 116, backlog: 10, xhdNotDkm: 51 },
      { id: 'v-peugeot', group: 'Kinh doanh Xe Du lịch', name: 'PEUGEOT', thT10: 1, carryOver: 0, planKhqt: 45, planGdtd: 15, contractTarget: 5, monthTarget: 3, planDkm: 5, dayKhqt: 4, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 59, cumGdtd: 6, contractActual: 2, monthActual: 2, cumDkm: 0, remKhqt: 169, remGdtd: 3, backlog: 0, xhdNotDkm: 2 },
      { id: 'v-bmw', group: 'Kinh doanh Xe Du lịch', name: 'BMW', thT10: 1, carryOver: 2, planKhqt: 27, planGdtd: 9, contractTarget: 3, monthTarget: 2, planDkm: 3, dayKhqt: 1, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 12, cumGdtd: 3, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 64, remGdtd: 5, backlog: 2, xhdNotDkm: 0 },
      { id: 'v-dl-sum', group: 'Kinh doanh Xe Du lịch', name: 'Tổng xe DL', isSummary: true, thT10: 123, carryOver: 3, planKhqt: 1566, planGdtd: 522, contractTarget: 174, monthTarget: 144, planDkm: 140, dayKhqt: 44, dayGdtd: 1, dayContract: 1, dayActual: 15, dayDkm: 7, cumKhqt: 1363, cumGdtd: 220, contractActual: 140, monthActual: 119, cumDkm: 135, remKhqt: 3876, remGdtd: 135, backlog: 21, xhdNotDkm: 65 },
      { id: 'v-sr-th', group: 'Kinh doanh Xe Du lịch', name: 'SR Thanh Hóa', isSubRow: true, thT10: 69, carryOver: 3, planKhqt: 855, planGdtd: 285, contractTarget: 95, monthTarget: 85, planDkm: 83, dayKhqt: 30, dayGdtd: 1, dayContract: 1, dayActual: 13, dayDkm: 7, cumKhqt: 990, cumGdtd: 134, contractActual: 82, monthActual: 72, cumDkm: 75, remKhqt: 2915, remGdtd: 108, backlog: 11, xhdNotDkm: 43 },
      { id: 'v-sr-hh', group: 'Kinh doanh Xe Du lịch', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 15, carryOver: 0, planKhqt: 198, planGdtd: 66, contractTarget: 22, monthTarget: 14, planDkm: 14, dayKhqt: 2, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 68, cumGdtd: 20, contractActual: 12, monthActual: 10, cumDkm: 16, remKhqt: 170, remGdtd: 6, backlog: 2, xhdNotDkm: 8 },
      { id: 'v-sr-tx', group: 'Kinh doanh Xe Du lịch', name: 'SR Thọ Xuân', isSubRow: true, thT10: 39, carryOver: 0, planKhqt: 513, planGdtd: 171, contractTarget: 57, monthTarget: 45, planDkm: 43, dayKhqt: 12, dayGdtd: 0, dayContract: 0, dayActual: 2, dayDkm: 0, cumKhqt: 305, cumGdtd: 66, contractActual: 46, monthActual: 37, cumDkm: 44, remKhqt: 791, remGdtd: 21, backlog: 8, xhdNotDkm: 14 },

      { id: 'v-tn', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI NHẸ', thT10: 52, carryOver: 0, planKhqt: 298, planGdtd: 98, contractTarget: 50, monthTarget: 47, planDkm: 44, dayKhqt: 46, dayGdtd: 9, dayContract: 1, dayActual: 11, dayDkm: 0, cumKhqt: 271, cumGdtd: 50, contractActual: 37, monthActual: 33, cumDkm: 20, remKhqt: 444, remGdtd: 22, backlog: 4, xhdNotDkm: 0 },
      { id: 'v-tt', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI TRUNG, BEN TRUNG', thT10: 10, carryOver: 0, planKhqt: 113, planGdtd: 28, contractTarget: 14, monthTarget: 14, planDkm: 14, dayKhqt: 11, dayGdtd: 1, dayContract: 0, dayActual: 1, dayDkm: 0, cumKhqt: 54, cumGdtd: 9, contractActual: 6, monthActual: 6, cumDkm: 5, remKhqt: 90, remGdtd: 4, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-tnang', group: 'Kinh doanh Xe Tải Bus', name: 'ĐK, SMRM, TẢI NẶNG', thT10: 1, carryOver: 0, planKhqt: 19, planGdtd: 6, contractTarget: 2, monthTarget: 2, planDkm: 5, dayKhqt: 1, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 5, cumGdtd: 3, contractActual: 2, monthActual: 1, cumDkm: 0, remKhqt: 10, remGdtd: 0, backlog: 1, xhdNotDkm: 0 },
      { id: 'v-bus', group: 'Kinh doanh Xe Tải Bus', name: 'BUS & MINI BUS', thT10: 1, carryOver: 0, planKhqt: 14, planGdtd: 2, contractTarget: 1, monthTarget: 1, planDkm: 2, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 2, dayDkm: 0, cumKhqt: 4, cumGdtd: 6, contractActual: 7, monthActual: 3, cumDkm: 0, remKhqt: 14, remGdtd: 2, backlog: 4, xhdNotDkm: 0 },
      { id: 'v-tb-sum', group: 'Kinh doanh Xe Tải Bus', name: 'Tổng xe TB', isSummary: true, thT10: 64, carryOver: 0, planKhqt: 444, planGdtd: 134, contractTarget: 67, monthTarget: 64, planDkm: 65, dayKhqt: 58, dayGdtd: 10, dayContract: 1, dayActual: 14, dayDkm: 0, cumKhqt: 334, cumGdtd: 68, contractActual: 52, monthActual: 43, cumDkm: 25, remKhqt: 558, remGdtd: 28, backlog: 9, xhdNotDkm: 0 },
      { id: 'v-tb-hh', group: 'Kinh doanh Xe Tải Bus', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 59, carryOver: 0, planKhqt: 330, planGdtd: 100, contractTarget: 50, monthTarget: 48, planDkm: 49, dayKhqt: 51, dayGdtd: 9, dayContract: 0, dayActual: 14, dayDkm: 0, cumKhqt: 237, cumGdtd: 54, contractActual: 41, monthActual: 33, cumDkm: 22, remKhqt: 353, remGdtd: 25, backlog: 8, xhdNotDkm: 0 },
      { id: 'v-tb-tx', group: 'Kinh doanh Xe Tải Bus', name: 'SR Thọ Xuân', isSubRow: true, thT10: 5, carryOver: 0, planKhqt: 114, planGdtd: 34, contractTarget: 17, monthTarget: 16, planDkm: 16, dayKhqt: 7, dayGdtd: 1, dayContract: 1, dayActual: 0, dayDkm: 0, cumKhqt: 97, cumGdtd: 14, contractActual: 11, monthActual: 10, cumDkm: 3, remKhqt: 205, remGdtd: 3, backlog: 1, xhdNotDkm: 0 },

      { id: 'v-qsd-kia', group: 'Kinh doanh Xe DL đã QSD', name: 'KIA (QSD)', thT10: 1, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 1, monthActual: 1, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-maz', group: 'Kinh doanh Xe DL đã QSD', name: 'MAZDA (QSD)', thT10: 2, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-pg', group: 'Kinh doanh Xe DL đã QSD', name: 'PEUGEOT (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 0, monthTarget: 0, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-bmw', group: 'Kinh doanh Xe DL đã QSD', name: 'BMW (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 1, monthTarget: 1, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-sum', group: 'Kinh doanh Xe DL đã QSD', name: 'Tổng xe DL đã QSD', isSummary: true, thT10: 3, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 5, monthTarget: 5, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 1, monthActual: 1, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
    ],
    dvptRows: [
      { id: 'dv-dl-kia', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Kia', thT10: 394, carryOver: 4, planVisits: 285, monthTarget: 474, planDvsc: 88, dayVisits: 8, dayActual: 9, dayDvsc: 3, cumVisits: 244, monthActual: 496, cumDvsc: 97, backlogVisits: 21, backlog: 25 },
      { id: 'dv-dl-maz', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Mazda', thT10: 2214, carryOver: 8, planVisits: 1587, monthTarget: 2711, planDvsc: 581, dayVisits: 49, dayActual: 105, dayDvsc: 33, cumVisits: 1085, monthActual: 2516, cumDvsc: 600, backlogVisits: 41, backlog: 184 },
      { id: 'dv-dl-pg', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Peugeot - BMW', thT10: 828, carryOver: 7, planVisits: 411, monthTarget: 935, planDvsc: 223, dayVisits: 16, dayActual: 38, dayDvsc: 9, cumVisits: 282, monthActual: 928, cumDvsc: 195, backlogVisits: 15, backlog: 73 },
      { id: 'dv-dl-ds', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Đồng sơn', thT10: 1086, carryOver: 221, planVisits: 317, monthTarget: 1713, planDvsc: 543, dayVisits: 10, dayActual: 59, dayDvsc: 30, cumVisits: 154, monthActual: 1194, cumDvsc: 435, backlogVisits: 34, backlog: 244 },
      { id: 'dv-dl-sum', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Tổng DVPT DL', isSummary: true, thT10: 4522, carryOver: 240, planVisits: 2600, monthTarget: 5834, planDvsc: 1435, dayVisits: 83, dayActual: 212, dayDvsc: 74, cumVisits: 1765, monthActual: 5134, cumDvsc: 1327, backlogVisits: 111, backlog: 526 },
      { id: 'dv-dl-xth', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thanh Hóa', isSubRow: true, thT10: 3802, carryOver: 237, planVisits: 2185, monthTarget: 5020, planDvsc: 1244, dayVisits: 71, dayActual: 197, dayDvsc: 71, cumVisits: 1467, monthActual: 4474, cumDvsc: 1168, backlogVisits: 66, backlog: 409 },
      { id: 'dv-dl-xtx', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 745, carryOver: 3, planVisits: 415, monthTarget: 814, planDvsc: 191, dayVisits: 12, dayActual: 19, dayDvsc: 4, cumVisits: 297, monthActual: 686, cumDvsc: 155, backlogVisits: 44, backlog: 117 },
      { id: 'dv-dl-xhh', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 42, carryOver: 0, planVisits: 0, monthTarget: 0, planDvsc: 0, dayVisits: 1, dayActual: 0, dayDvsc: 0, cumVisits: 18, monthActual: 24, cumDvsc: 4, backlogVisits: 1, backlog: 0 },

      { id: 'dv-tb-t', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Tải', thT10: 1339, carryOver: 31, planVisits: 740, monthTarget: 1463, planDvsc: 416, dayVisits: 22, dayActual: 35, dayDvsc: 0, cumVisits: 651, monthActual: 1360, cumDvsc: 346, backlogVisits: 141, backlog: 232 },
      { id: 'dv-tb-b', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Bus', thT10: 396, carryOver: 7, planVisits: 211, monthTarget: 571, planDvsc: 190, dayVisits: 7, dayActual: 31, dayDvsc: 0, cumVisits: 104, monthActual: 433, cumDvsc: 150, backlogVisits: 34, backlog: 217 },
      { id: 'dv-tb-ds', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Đồng Sơn (TB)', thT10: 784, carryOver: 30, planVisits: 130, monthTarget: 708, planDvsc: 307, dayVisits: 2, dayActual: 51, dayDvsc: 0, cumVisits: 81, monthActual: 467, cumDvsc: 164, backlogVisits: 24, backlog: 307 },
      { id: 'dv-tb-bl', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Bán lẻ PT-VT', thT10: 144, carryOver: 0, planVisits: 0, monthTarget: 258, planDvsc: 0, dayVisits: 0, dayActual: 0, dayDvsc: 0, cumVisits: 0, monthActual: 139, cumDvsc: 0, backlogVisits: 0, backlog: 300 },
      { id: 'dv-tb-sum', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Tổng DVPT TB', isSummary: true, thT10: 2663, carryOver: 68, planVisits: 1081, monthTarget: 3000, planDvsc: 913, dayVisits: 31, dayActual: 118, dayDvsc: 0, cumVisits: 836, monthActual: 2398, cumDvsc: 660, backlogVisits: 199, backlog: 1056 },
      { id: 'dv-tb-xhh', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 2060, carryOver: 68, planVisits: 791, monthTarget: 2350, planDvsc: 757, dayVisits: 28, dayActual: 114, dayDvsc: 0, cumVisits: 627, monthActual: 1890, cumDvsc: 545, backlogVisits: 165, backlog: 975 },
      { id: 'dv-tb-xtx', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 604, carryOver: 0, planVisits: 290, monthTarget: 650, planDvsc: 156, dayVisits: 3, dayActual: 4, dayDvsc: 0, cumVisits: 209, monthActual: 509, cumDvsc: 115, backlogVisits: 34, backlog: 81 },
    ],
    checkpoints: [
      { id: 'dc-1', dept: 'PKD Xe Du lịch', task: 'Cập nhật Ký HĐ mới, XHĐ, HĐ chưa XHĐ (Kia, Mazda, Peugeot, BMW)', deadline: '17:30', done: true },
      { id: 'dc-2', dept: 'PKD Xe Tải Bus', task: 'Cập nhật Ký HĐ mới, XHĐ, HĐ chưa XHĐ tại SR Hoằng Hóa & Thọ Xuân', deadline: '17:30', done: true },
      { id: 'dc-3', dept: 'Phòng DVPT DL & TB', task: 'Chốt lượt xe, tổng DT DVPT, DT DVSC và tồn xưởng cuối ngày', deadline: '18:00', done: true },
      { id: 'dc-4', dept: 'Trợ lý Kế hoạch', task: 'Kiểm tra đủ 5/5 mảng, tổng hợp đánh giá và chụp khung hình báo cáo ngày', deadline: '19:00', done: false },
    ],
  },
  weekly: {
    cutoffLabel: '12:00 Thứ Hai hàng tuần',
    sourceFile: 'BC THEO DÕI THỰC HIỆN HÀNG TUẦN NĂM 2026.xlsx',
    thresholds: {
      weeklyRedBelow: 80,
      monthCumByWeek: { 1: 25, 2: 50, 3: 75, 4: 100 },
    },
    weeks: [
      { id: 'w1', num: 1, label: 'Tuần 1 (01/11 – 08/11)' },
      { id: 'w2', num: 2, label: 'Tuần 2 (09/11 – 15/11)' },
      { id: 'w3', num: 3, label: 'Tuần 3 (16/11 – 22/11)' },
      { id: 'w4', num: 4, label: 'Tuần 4 (23/11 – 30/11)' },
    ],
    items: [
      {
        id: 'w-kia', group: 'Kinh doanh Xe', name: 'Xe KIA (XHĐ)', unit: 'Xe', monthTarget: 42, cumTo22: 3, estMonth: 30,
        byWeek: {
          w1: { kh: 1, th: 0, contractKh: 7, contractTh: 6 },
          w2: { kh: 3, th: 1, contractKh: 6, contractTh: 6 },
          w3: { kh: 3, th: 2, contractKh: 9, contractTh: 7 },
          w4: { kh: 6, th: 1, contractKh: 9, contractTh: 3 },
        },
        advisory: 'Đẩy nhanh giải ngân và xuất hóa đơn các hợp đồng tồn của nhóm SUV doanh số.',
      },
      {
        id: 'w-mazda', group: 'Kinh doanh Xe', name: 'Xe MAZDA (XHĐ)', unit: 'Xe', monthTarget: 77, cumTo22: 14, estMonth: 76,
        byWeek: {
          w1: { kh: 1, th: 0, contractKh: 14, contractTh: 8 },
          w2: { kh: 4, th: 5, contractKh: 21, contractTh: 17 },
          w3: { kh: 8, th: 9, contractKh: 25, contractTh: 27 },
          w4: { kh: 31, th: 28, contractKh: 26, contractTh: 32 },
        },
        advisory: 'Tốc độ Ký HĐ đạt tốt; tập trung dồn lực giao xe Tuần 4 để đạt >= 76 xe XHĐ.',
      },
      {
        id: 'w-peugeot', group: 'Kinh doanh Xe', name: 'Xe PEUGEOT (XHĐ)', unit: 'Xe', monthTarget: 6, cumTo22: 1, estMonth: 3,
        byWeek: {
          w1: { kh: 0, th: 0, contractKh: 1, contractTh: 1 },
          w2: { kh: 1, th: 1, contractKh: 3, contractTh: 0 },
          w3: { kh: 0, th: 0, contractKh: 2, contractTh: 0 },
          w4: { kh: 2, th: 0, contractKh: 2, contractTh: 0 },
        },
        advisory: 'Cảnh báo đỏ tiến độ lũy kế; rà soát danh sách khách hàng tiềm năng 2008 & 3008.',
      },
      {
        id: 'w-bmw', group: 'Kinh doanh Xe', name: 'Xe BMW (XHĐ)', unit: 'Xe', monthTarget: 5, cumTo22: 0, estMonth: 2,
        byWeek: {
          w1: { kh: 0, th: 0, contractKh: 1, contractTh: 0 },
          w2: { kh: 0, th: 0, contractKh: 1, contractTh: 0 },
          w3: { kh: 0, th: 0, contractKh: 2, contractTh: 0 },
          w4: { kh: 1, th: 0, contractKh: 4, contractTh: 1 },
        },
        advisory: 'Bám sát lịch xe về và phối hợp tư vấn khách hàng cao cấp tại TP. Thanh Hóa.',
      },
      {
        id: 'w-tb', group: 'Kinh doanh Xe', name: 'Xe TẢI, BUS (XHĐ)', unit: 'Xe', monthTarget: 72, cumTo22: 33, estMonth: 64,
        byWeek: {
          w1: { kh: 4, th: 3, contractKh: 24, contractTh: 17 },
          w2: { kh: 9, th: 9, contractKh: 17, contractTh: 17 },
          w3: { kh: 12, th: 12, contractKh: 16, contractTh: 16 },
          w4: { kh: 46, th: 16, contractKh: 9, contractTh: 14 },
        },
        advisory: 'Duy trì nhịp Tải nhẹ, Tải trung và đẩy nhanh thủ tục hồ sơ vay cho các đơn Tải nặng/Bus.',
      },
      {
        id: 'w-dvdl', group: 'Dịch vụ Phụ tùng', name: 'Tổng DT DVPT Xe Du lịch', unit: 'Tr.đ', monthTarget: 5926, cumTo22: 2807, estMonth: 5353,
        byWeek: {
          w1: { kh: 957, th: 1034, contractKh: 406, contractTh: 553 },
          w2: { kh: 1117, th: 924, contractKh: 474, contractTh: 376 },
          w3: { kh: 891, th: 846, contractKh: 352, contractTh: 388 },
          w4: { kh: 1523, th: 299, contractKh: 601, contractTh: 108 },
        },
        advisory: 'Cần đẩy nhanh quyết toán hồ sơ bảo hiểm đồng sơn tồn xưởng (1.158 tr.đ) trong Tuần 4.',
      },
      {
        id: 'w-dvtb', group: 'Dịch vụ Phụ tùng', name: 'Tổng DT DVPT Xe Tải Bus', unit: 'Tr.đ', monthTarget: 3564, cumTo22: 1257, estMonth: 2853,
        byWeek: {
          w1: { kh: 855, th: 411, contractKh: 306, contractTh: 178 },
          w2: { kh: 855, th: 366, contractKh: 306, contractTh: 171 },
          w3: { kh: 855, th: 480, contractKh: 306, contractTh: 173 },
          w4: { kh: 716, th: 374, contractKh: 253, contractTh: 128 },
        },
        advisory: 'Tỷ lệ TH tuần dưới ngưỡng 80%; tăng cường mời xe bảo dưỡng đội xe tải/bus và xử lý tồn xưởng 977 tr.đ.',
      },
    ],
    checkpoints: [
      { id: 'wc-1', dept: 'Các Bộ phận KD & DVPT', task: 'Hoàn tất chốt số liệu tuần & giải trình nguyên nhân các chỉ tiêu dưới 80%', deadline: '09:30 Thứ Hai', done: true },
      { id: 'wc-2', dept: 'Trợ lý Kế hoạch', task: 'Đối chiếu số liệu 8 sheet trong BC THEO DÕI THỰC HIỆN HÀNG TUẦN NĂM 2026', deadline: '11:00 Thứ Hai', done: true },
      { id: 'wc-3', dept: 'Trợ lý Kế hoạch', task: 'Hoàn thành Đánh giá thực hiện Tuần & Tham mưu giải pháp trình giao ban', deadline: '12:00 Thứ Hai', done: false },
    ],
  },
};
