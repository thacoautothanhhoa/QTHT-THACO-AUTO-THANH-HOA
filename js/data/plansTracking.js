/**
 * Dữ liệu theo dõi & đánh giá thực hiện Kế hoạch Hàng ngày (chốt 19:00) và Hàng tuần (12:00 Thứ Hai)
 * Nguồn:
 * 1) Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx (Sheet: BC NGÀY (HÀNG NGÀY))
 * 2) BC THEO DÕI THỰC HIỆN HÀNG TUẦN NĂM 2026.xlsx
 */
window.PP = window.PP || {};
window.PP.PLANS_TRACKING = {
  dataVersion: '2026-12-08T17:04:23',
  daily: {
    dataVersion: '2026-12-08T17:04:23',
    syncedAt: '08/12/2026 17:04',
    reportDate: '08/12/2026',
    cutoffTime: '19:00',
    sourceFile: 'Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx',
    previousDay: {
      reportDate: '07/12/2026',
      arrays: {
        'Kinh doanh Xe Du lịch': { prevMonthActual: 1, prevContractActual: 28 },
        'Kinh doanh Xe Tải Bus': { prevMonthActual: 0, prevContractActual: 8 },
        'Kinh doanh Xe DL đã QSD': { prevMonthActual: 0, prevContractActual: 0 },
        'Dịch vụ Phụ tùng Du lịch': { prevMonthActual: 631, prevDvscActual: 166 },
        'Dịch vụ Phụ tùng Tải Bus': { prevMonthActual: 501, prevDvscActual: 137.6 },
      },
    },
    confirmedZeroArrays: [],
    vehicleRows: [
      { id: 'v-kia', group: 'Kinh doanh Xe Du lịch', name: 'KIA', thT10: 27, carryOver: 0, planKhqt: 342, planGdtd: 114, contractTarget: 38, monthTarget: 36, planDkm: 33, dayKhqt: 16, dayGdtd: 1, dayContract: 2, dayActual: 0, dayDkm: 0, cumKhqt: 67, cumGdtd: 16, contractActual: 5, monthActual: 1, cumDkm: 4, remKhqt: 69, remGdtd: 18, backlog: 4, xhdNotDkm: 16 },
      { id: 'v-mazda', group: 'Kinh doanh Xe Du lịch', name: 'MAZDA', thT10: 94, carryOver: 1, planKhqt: 954, planGdtd: 318, contractTarget: 106, monthTarget: 100, planDkm: 99, dayKhqt: 50, dayGdtd: 8, dayContract: 2, dayActual: 2, dayDkm: 4, cumKhqt: 346, cumGdtd: 74, contractActual: 27, monthActual: 2, cumDkm: 24, remKhqt: 312, remGdtd: 134, backlog: 26, xhdNotDkm: 40 },
      { id: 'v-peugeot', group: 'Kinh doanh Xe Du lịch', name: 'PEUGEOT', thT10: 1, carryOver: 0, planKhqt: 45, planGdtd: 15, contractTarget: 5, monthTarget: 5, planDkm: 5, dayKhqt: 2, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 21, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 27, remGdtd: 4, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-bmw', group: 'Kinh doanh Xe Du lịch', name: 'BMW', thT10: 1, carryOver: 2, planKhqt: 27, planGdtd: 9, contractTarget: 3, monthTarget: 3, planDkm: 3, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 3, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 2, backlog: 2, xhdNotDkm: 0 },
      { id: 'v-dl-sum', group: 'Kinh doanh Xe Du lịch', name: 'Tổng xe DL', isSummary: true, thT10: 123, carryOver: 3, planKhqt: 1368, planGdtd: 456, contractTarget: 152, monthTarget: 144, planDkm: 140, dayKhqt: 68, dayGdtd: 9, dayContract: 4, dayActual: 2, dayDkm: 4, cumKhqt: 437, cumGdtd: 90, contractActual: 32, monthActual: 3, cumDkm: 28, remKhqt: 408, remGdtd: 158, backlog: 32, xhdNotDkm: 56 },
      { id: 'v-sr-th', group: 'Kinh doanh Xe Du lịch', name: 'SR Thanh Hóa', isSubRow: true, thT10: 69, carryOver: 3, planKhqt: 801, planGdtd: 267, contractTarget: 89, monthTarget: 88, planDkm: 83, dayKhqt: 43, dayGdtd: 5, dayContract: 2, dayActual: 2, dayDkm: 3, cumKhqt: 322, cumGdtd: 58, contractActual: 22, monthActual: 2, cumDkm: 16, remKhqt: 265, remGdtd: 118, backlog: 23, xhdNotDkm: 32 },
      { id: 'v-sr-hh', group: 'Kinh doanh Xe Du lịch', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 15, carryOver: 0, planKhqt: 153, planGdtd: 51, contractTarget: 17, monthTarget: 14, planDkm: 14, dayKhqt: 2, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 1, cumKhqt: 18, cumGdtd: 4, contractActual: 2, monthActual: 0, cumDkm: 4, remKhqt: 51, remGdtd: 7, backlog: 2, xhdNotDkm: 10 },
      { id: 'v-sr-tx', group: 'Kinh doanh Xe Du lịch', name: 'SR Thọ Xuân', isSubRow: true, thT10: 39, carryOver: 0, planKhqt: 414, planGdtd: 138, contractTarget: 46, monthTarget: 42, planDkm: 43, dayKhqt: 23, dayGdtd: 4, dayContract: 2, dayActual: 0, dayDkm: 0, cumKhqt: 97, cumGdtd: 28, contractActual: 8, monthActual: 1, cumDkm: 8, remKhqt: 92, remGdtd: 33, backlog: 7, xhdNotDkm: 14 },

      { id: 'v-tn', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI NHẸ', thT10: 52, carryOver: 0, planKhqt: 298, planGdtd: 98, contractTarget: 50, monthTarget: 47, planDkm: 44, dayKhqt: 30, dayGdtd: 4, dayContract: 1, dayActual: 1, dayDkm: 0, cumKhqt: 117, cumGdtd: 19, contractActual: 8, monthActual: 1, cumDkm: 0, remKhqt: 428, remGdtd: 25, backlog: 7, xhdNotDkm: 0 },
      { id: 'v-tt', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI TRUNG, BEN TRUNG', thT10: 10, carryOver: 0, planKhqt: 113, planGdtd: 28, contractTarget: 14, monthTarget: 14, planDkm: 14, dayKhqt: 7, dayGdtd: 1, dayContract: 1, dayActual: 1, dayDkm: 0, cumKhqt: 26, cumGdtd: 2, contractActual: 2, monthActual: 1, cumDkm: 0, remKhqt: 86, remGdtd: 3, backlog: 1, xhdNotDkm: 0 },
      { id: 'v-tnang', group: 'Kinh doanh Xe Tải Bus', name: 'ĐK, SMRM, TẢI NẶNG', thT10: 1, carryOver: 0, planKhqt: 19, planGdtd: 6, contractTarget: 2, monthTarget: 2, planDkm: 5, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 1, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 8, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-bus', group: 'Kinh doanh Xe Tải Bus', name: 'BUS & MINI BUS', thT10: 1, carryOver: 0, planKhqt: 14, planGdtd: 2, contractTarget: 1, monthTarget: 1, planDkm: 2, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 2, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 14, remGdtd: 1, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-tb-sum', group: 'Kinh doanh Xe Tải Bus', name: 'Tổng xe TB', isSummary: true, thT10: 64, carryOver: 0, planKhqt: 444, planGdtd: 134, contractTarget: 67, monthTarget: 64, planDkm: 65, dayKhqt: 37, dayGdtd: 5, dayContract: 2, dayActual: 2, dayDkm: 0, cumKhqt: 146, cumGdtd: 21, contractActual: 10, monthActual: 2, cumDkm: 0, remKhqt: 536, remGdtd: 29, backlog: 8, xhdNotDkm: 0 },
      { id: 'v-tb-hh', group: 'Kinh doanh Xe Tải Bus', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 59, carryOver: 0, planKhqt: 330, planGdtd: 100, contractTarget: 50, monthTarget: 48, planDkm: 49, dayKhqt: 27, dayGdtd: 5, dayContract: 2, dayActual: 2, dayDkm: 0, cumKhqt: 108, cumGdtd: 16, contractActual: 8, monthActual: 2, cumDkm: 0, remKhqt: 355, remGdtd: 22, backlog: 6, xhdNotDkm: 0 },
      { id: 'v-tb-tx', group: 'Kinh doanh Xe Tải Bus', name: 'SR Thọ Xuân', isSubRow: true, thT10: 5, carryOver: 0, planKhqt: 114, planGdtd: 34, contractTarget: 17, monthTarget: 16, planDkm: 16, dayKhqt: 10, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 38, cumGdtd: 5, contractActual: 2, monthActual: 0, cumDkm: 0, remKhqt: 181, remGdtd: 7, backlog: 2, xhdNotDkm: 0 },

      { id: 'v-qsd-kia', group: 'Kinh doanh Xe DL đã QSD', name: 'KIA (QSD)', thT10: 1, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-maz', group: 'Kinh doanh Xe DL đã QSD', name: 'MAZDA (QSD)', thT10: 2, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-pg', group: 'Kinh doanh Xe DL đã QSD', name: 'PEUGEOT (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 0, monthTarget: 0, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-bmw', group: 'Kinh doanh Xe DL đã QSD', name: 'BMW (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 1, monthTarget: 1, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-sum', group: 'Kinh doanh Xe DL đã QSD', name: 'Tổng xe DL đã QSD', isSummary: true, thT10: 3, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 5, monthTarget: 5, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
    ],
    dvptRows: [
      { id: 'dv-dl-kia', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Kia', thT10: 394, carryOver: 4, planVisits: 285, monthTarget: 474, planDvsc: 88, dayVisits: 8, dayActual: 19, dayDvsc: 5, cumVisits: 44, monthActual: 83, cumDvsc: 18, backlogVisits: 8, backlog: 14 },
      { id: 'dv-dl-maz', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Mazda', thT10: 2214, carryOver: 8, planVisits: 1587, monthTarget: 2711, planDvsc: 581, dayVisits: 51, dayActual: 95, dayDvsc: 26, cumVisits: 211, monthActual: 477, cumDvsc: 116, backlogVisits: 43, backlog: 99 },
      { id: 'dv-dl-pg', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Peugeot - BMW', thT10: 828, carryOver: 7, planVisits: 411, monthTarget: 935, planDvsc: 223, dayVisits: 12, dayActual: 29, dayDvsc: 7, cumVisits: 53, monthActual: 162, cumDvsc: 33, backlogVisits: 14, backlog: 104 },
      { id: 'dv-dl-ds', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Đồng sơn', thT10: 1086, carryOver: 221, planVisits: 317, monthTarget: 1713, planDvsc: 543, dayVisits: 11, dayActual: 34, dayDvsc: 20, cumVisits: 31, monthActual: 85, cumDvsc: 56, backlogVisits: 33, backlog: 515 },
      { id: 'dv-dl-sum', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Tổng DVPT DL', isSummary: true, thT10: 4522, carryOver: 240, planVisits: 2600, monthTarget: 5834, planDvsc: 1435, dayVisits: 82, dayActual: 176, dayDvsc: 57, cumVisits: 339, monthActual: 807, cumDvsc: 223, backlogVisits: 98, backlog: 731 },
      { id: 'dv-dl-xth', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thanh Hóa', isSubRow: true, thT10: 3802, carryOver: 237, planVisits: 2185, monthTarget: 5020, planDvsc: 1244, dayVisits: 63, dayActual: 121, dayDvsc: 43, cumVisits: 278, monthActual: 685, cumDvsc: 190, backlogVisits: 71, backlog: 630 },
      { id: 'dv-dl-xtx', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 745, carryOver: 3, planVisits: 415, monthTarget: 814, planDvsc: 191, dayVisits: 16, dayActual: 47, dayDvsc: 13, cumVisits: 58, monthActual: 126, cumDvsc: 30, backlogVisits: 26, backlog: 101 },
      { id: 'dv-dl-xhh', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 42, carryOver: 0, planVisits: 0, monthTarget: 0, planDvsc: 0, dayVisits: 3, dayActual: 8, dayDvsc: 1, cumVisits: 9, monthActual: 16, cumDvsc: 3, backlogVisits: 1, backlog: 0 },

      { id: 'dv-tb-t', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Tải', thT10: 1339, carryOver: 31, planVisits: 740, monthTarget: 1463, planDvsc: 416, dayVisits: 19, dayActual: 55, dayDvsc: 6.1, cumVisits: 176, monthActual: 358, cumDvsc: 91, backlogVisits: 76, backlog: 132 },
      { id: 'dv-tb-b', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Bus', thT10: 396, carryOver: 7, planVisits: 211, monthTarget: 571, planDvsc: 190, dayVisits: 1, dayActual: 0, dayDvsc: 0.1, cumVisits: 21, monthActual: 79, cumDvsc: 29, backlogVisits: 11, backlog: 50 },
      { id: 'dv-tb-ds', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Đồng Sơn (TB)', thT10: 784, carryOver: 30, planVisits: 130, monthTarget: 708, planDvsc: 307, dayVisits: 1, dayActual: 1, dayDvsc: 0.1, cumVisits: 23, monthActual: 103, cumDvsc: 24, backlogVisits: 9, backlog: 47 },
      { id: 'dv-tb-bl', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Bán lẻ PT-VT', thT10: 144, carryOver: 0, planVisits: 0, monthTarget: 258, planDvsc: 0, dayVisits: 0, dayActual: 9, dayDvsc: 0, cumVisits: 0, monthActual: 25, cumDvsc: 0, backlogVisits: 0, backlog: 0 },
      { id: 'dv-tb-sum', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Tổng DVPT TB', isSummary: true, thT10: 2663, carryOver: 68, planVisits: 1081, monthTarget: 3000, planDvsc: 913, dayVisits: 21, dayActual: 65, dayDvsc: 6.4, cumVisits: 220, monthActual: 566, cumDvsc: 144, backlogVisits: 96, backlog: 229 },
      { id: 'dv-tb-xhh', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 2060, carryOver: 68, planVisits: 791, monthTarget: 2350, planDvsc: 757, dayVisits: 13, dayActual: 33, dayDvsc: 1.3, cumVisits: 165, monthActual: 416, cumDvsc: 111, backlogVisits: 79, backlog: 213 },
      { id: 'dv-tb-xtx', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 604, carryOver: 0, planVisits: 290, monthTarget: 650, planDvsc: 156, dayVisits: 8, dayActual: 32, dayDvsc: 5.1, cumVisits: 55, monthActual: 150, cumDvsc: 33, backlogVisits: 17, backlog: 16 },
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
