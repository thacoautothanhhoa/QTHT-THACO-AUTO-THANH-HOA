/**
 * Dữ liệu theo dõi & đánh giá thực hiện Kế hoạch Hàng ngày (chốt 19:00) và Hàng tuần (12:00 Thứ Hai)
 * Nguồn:
 * 1) Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx (Sheet: BC NGÀY (HÀNG NGÀY))
 * 2) BC THEO DÕI THỰC HIỆN HÀNG TUẦN NĂM 2026.xlsx
 */
window.PP = window.PP || {};
window.PP.PLANS_TRACKING = {
  dataVersion: '2027-01-02T08:32:39',
  daily: {
    dataVersion: '2027-01-02T08:32:39',
    syncedAt: '02/01/2027 08:32',
    reportDate: '31/12/2026',
    cutoffTime: '19:00',
    sourceFile: 'Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx',
    previousDay: {
      reportDate: '30/12/2026',
      arrays: {
        'Kinh doanh Xe Du lịch': { prevMonthActual: 123, prevContractActual: 144 },
        'Kinh doanh Xe Tải Bus': { prevMonthActual: 44, prevContractActual: 54 },
        'Kinh doanh Xe DL đã QSD': { prevMonthActual: 2, prevContractActual: 3 },
        'Dịch vụ Phụ tùng Du lịch': { prevMonthActual: 5294, prevDvscActual: 1371 },
        'Dịch vụ Phụ tùng Tải Bus': { prevMonthActual: 3008, prevDvscActual: 729 },
      },
    },
    confirmedZeroArrays: [],
    vehicleRows: [
      { id: 'v-kia', group: 'Kinh doanh Xe Du lịch', name: 'KIA', thT10: 27, carryOver: 0, planKhqt: 477, planGdtd: 159, contractTarget: 53, monthTarget: 39, planDkm: 33, dayKhqt: 13, dayGdtd: 5, dayContract: 2, dayActual: 5, dayDkm: 1, cumKhqt: 240, cumGdtd: 56, contractActual: 33, monthActual: 33, cumDkm: 36, remKhqt: 553, remGdtd: 19, backlog: 0, xhdNotDkm: 16 },
      { id: 'v-mazda', group: 'Kinh doanh Xe Du lịch', name: 'MAZDA', thT10: 94, carryOver: 1, planKhqt: 1017, planGdtd: 339, contractTarget: 113, monthTarget: 100, planDkm: 99, dayKhqt: 56, dayGdtd: 42, dayContract: 7, dayActual: 13, dayDkm: 4, cumKhqt: 1047, cumGdtd: 326, contractActual: 110, monthActual: 107, cumDkm: 115, remKhqt: 3106, remGdtd: 278, backlog: 1, xhdNotDkm: 54 },
      { id: 'v-peugeot', group: 'Kinh doanh Xe Du lịch', name: 'PEUGEOT', thT10: 1, carryOver: 0, planKhqt: 45, planGdtd: 15, contractTarget: 5, monthTarget: 3, planDkm: 5, dayKhqt: 6, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 71, cumGdtd: 6, contractActual: 2, monthActual: 2, cumDkm: 0, remKhqt: 175, remGdtd: 1, backlog: 0, xhdNotDkm: 2 },
      { id: 'v-bmw', group: 'Kinh doanh Xe Du lịch', name: 'BMW', thT10: 1, carryOver: 2, planKhqt: 27, planGdtd: 9, contractTarget: 3, monthTarget: 2, planDkm: 3, dayKhqt: 1, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 23, cumGdtd: 4, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 67, remGdtd: 6, backlog: 2, xhdNotDkm: 0 },
      { id: 'v-dl-sum', group: 'Kinh doanh Xe Du lịch', name: 'Tổng xe DL', isSummary: true, thT10: 123, carryOver: 3, planKhqt: 1566, planGdtd: 522, contractTarget: 174, monthTarget: 144, planDkm: 140, dayKhqt: 76, dayGdtd: 47, dayContract: 9, dayActual: 18, dayDkm: 5, cumKhqt: 1381, cumGdtd: 392, contractActual: 145, monthActual: 142, cumDkm: 151, remKhqt: 3901, remGdtd: 304, backlog: 3, xhdNotDkm: 72 },
      { id: 'v-sr-th', group: 'Kinh doanh Xe Du lịch', name: 'SR Thanh Hóa', isSubRow: true, thT10: 69, carryOver: 3, planKhqt: 855, planGdtd: 285, contractTarget: 95, monthTarget: 85, planDkm: 83, dayKhqt: 49, dayGdtd: 38, dayContract: 3, dayActual: 7, dayDkm: 4, cumKhqt: 970, cumGdtd: 289, contractActual: 82, monthActual: 80, cumDkm: 83, remKhqt: 2849, remGdtd: 264, backlog: 3, xhdNotDkm: 43 },
      { id: 'v-sr-hh', group: 'Kinh doanh Xe Du lịch', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 15, carryOver: 0, planKhqt: 198, planGdtd: 66, contractTarget: 22, monthTarget: 14, planDkm: 14, dayKhqt: 2, dayGdtd: 2, dayContract: 2, dayActual: 4, dayDkm: 1, cumKhqt: 75, cumGdtd: 24, contractActual: 15, monthActual: 15, cumDkm: 19, remKhqt: 164, remGdtd: 6, backlog: 0, xhdNotDkm: 10 },
      { id: 'v-sr-tx', group: 'Kinh doanh Xe Du lịch', name: 'SR Thọ Xuân', isSubRow: true, thT10: 39, carryOver: 0, planKhqt: 513, planGdtd: 171, contractTarget: 57, monthTarget: 45, planDkm: 43, dayKhqt: 25, dayGdtd: 7, dayContract: 4, dayActual: 7, dayDkm: 0, cumKhqt: 336, cumGdtd: 79, contractActual: 48, monthActual: 47, cumDkm: 49, remKhqt: 888, remGdtd: 34, backlog: 0, xhdNotDkm: 19 },

      { id: 'v-tn', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI NHẸ', thT10: 52, carryOver: 0, planKhqt: 298, planGdtd: 98, contractTarget: 50, monthTarget: 47, planDkm: 44, dayKhqt: 19, dayGdtd: 6, dayContract: 3, dayActual: 6, dayDkm: 1, cumKhqt: 286, cumGdtd: 51, contractActual: 39, monthActual: 39, cumDkm: 38, remKhqt: 447, remGdtd: 21, backlog: 0, xhdNotDkm: 3 },
      { id: 'v-tt', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI TRUNG, BEN TRUNG', thT10: 10, carryOver: 0, planKhqt: 113, planGdtd: 28, contractTarget: 14, monthTarget: 14, planDkm: 14, dayKhqt: 1, dayGdtd: 0, dayContract: 0, dayActual: 1, dayDkm: 0, cumKhqt: 55, cumGdtd: 8, contractActual: 7, monthActual: 7, cumDkm: 10, remKhqt: 85, remGdtd: 2, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-tnang', group: 'Kinh doanh Xe Tải Bus', name: 'ĐK, SMRM, TẢI NẶNG', thT10: 1, carryOver: 0, planKhqt: 19, planGdtd: 6, contractTarget: 2, monthTarget: 2, planDkm: 5, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 2, dayDkm: 0, cumKhqt: 5, cumGdtd: 5, contractActual: 4, monthActual: 4, cumDkm: 2, remKhqt: 9, remGdtd: 0, backlog: 0, xhdNotDkm: 2 },
      { id: 'v-bus', group: 'Kinh doanh Xe Tải Bus', name: 'BUS & MINI BUS', thT10: 1, carryOver: 0, planKhqt: 14, planGdtd: 2, contractTarget: 1, monthTarget: 1, planDkm: 2, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 5, cumGdtd: 6, contractActual: 7, monthActual: 3, cumDkm: 0, remKhqt: 14, remGdtd: 2, backlog: 4, xhdNotDkm: 4 },
      { id: 'v-tb-sum', group: 'Kinh doanh Xe Tải Bus', name: 'Tổng xe TB', isSummary: true, thT10: 64, carryOver: 0, planKhqt: 444, planGdtd: 134, contractTarget: 67, monthTarget: 64, planDkm: 65, dayKhqt: 20, dayGdtd: 6, dayContract: 3, dayActual: 9, dayDkm: 1, cumKhqt: 351, cumGdtd: 70, contractActual: 57, monthActual: 53, cumDkm: 50, remKhqt: 555, remGdtd: 25, backlog: 4, xhdNotDkm: 9 },
      { id: 'v-tb-hh', group: 'Kinh doanh Xe Tải Bus', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 59, carryOver: 0, planKhqt: 330, planGdtd: 100, contractTarget: 50, monthTarget: 48, planDkm: 49, dayKhqt: 9, dayGdtd: 6, dayContract: 3, dayActual: 8, dayDkm: 1, cumKhqt: 247, cumGdtd: 53, contractActual: 46, monthActual: 42, cumDkm: 44, remKhqt: 345, remGdtd: 18, backlog: 4, xhdNotDkm: 8 },
      { id: 'v-tb-tx', group: 'Kinh doanh Xe Tải Bus', name: 'SR Thọ Xuân', isSubRow: true, thT10: 5, carryOver: 0, planKhqt: 114, planGdtd: 34, contractTarget: 17, monthTarget: 16, planDkm: 16, dayKhqt: 11, dayGdtd: 0, dayContract: 0, dayActual: 1, dayDkm: 0, cumKhqt: 104, cumGdtd: 17, contractActual: 11, monthActual: 11, cumDkm: 6, remKhqt: 210, remGdtd: 7, backlog: 0, xhdNotDkm: 1 },

      { id: 'v-qsd-kia', group: 'Kinh doanh Xe DL đã QSD', name: 'KIA (QSD)', thT10: 1, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 2, monthActual: 2, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-maz', group: 'Kinh doanh Xe DL đã QSD', name: 'MAZDA (QSD)', thT10: 2, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 4, monthActual: 4, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-pg', group: 'Kinh doanh Xe DL đã QSD', name: 'PEUGEOT (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 0, monthTarget: 0, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-bmw', group: 'Kinh doanh Xe DL đã QSD', name: 'BMW (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 1, monthTarget: 1, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-sum', group: 'Kinh doanh Xe DL đã QSD', name: 'Tổng xe DL đã QSD', isSummary: true, thT10: 3, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 5, monthTarget: 5, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 6, monthActual: 6, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
    ],
    dvptRows: [
      { id: 'dv-dl-kia', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Kia', thT10: 394, carryOver: 4, planVisits: 285, monthTarget: 474, planDvsc: 88, dayVisits: 6, dayActual: 9, dayDvsc: 4, cumVisits: 280, monthActual: 600, cumDvsc: 109, backlogVisits: 0, backlog: 0 },
      { id: 'dv-dl-maz', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Mazda', thT10: 2214, carryOver: 8, planVisits: 1587, monthTarget: 2711, planDvsc: 581, dayVisits: 44, dayActual: 86, dayDvsc: 25, cumVisits: 1212, monthActual: 2814, cumDvsc: 672, backlogVisits: 4, backlog: 8 },
      { id: 'dv-dl-pg', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Peugeot - BMW', thT10: 828, carryOver: 7, planVisits: 411, monthTarget: 935, planDvsc: 223, dayVisits: 11, dayActual: 56, dayDvsc: 5, cumVisits: 314, monthActual: 1055, cumDvsc: 217, backlogVisits: 3, backlog: 9 },
      { id: 'dv-dl-ds', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Đồng sơn', thT10: 1086, carryOver: 221, planVisits: 317, monthTarget: 1713, planDvsc: 543, dayVisits: 4, dayActual: 19, dayDvsc: 18, cumVisits: 183, monthActual: 1482, cumDvsc: 521, backlogVisits: 5, backlog: 13 },
      { id: 'dv-dl-sum', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Tổng DVPT DL', isSummary: true, thT10: 4522, carryOver: 240, planVisits: 2600, monthTarget: 5834, planDvsc: 1435, dayVisits: 65, dayActual: 171, dayDvsc: 51, cumVisits: 1989, monthActual: 5951, cumDvsc: 1518, backlogVisits: 12, backlog: 30 },
      { id: 'dv-dl-xth', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thanh Hóa', isSubRow: true, thT10: 3802, carryOver: 237, planVisits: 2185, monthTarget: 5020, planDvsc: 1244, dayVisits: 57, dayActual: 162, dayDvsc: 49, cumVisits: 1639, monthActual: 5105, cumDvsc: 1337, backlogVisits: 1, backlog: 27 },
      { id: 'dv-dl-xtx', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 745, carryOver: 3, planVisits: 415, monthTarget: 814, planDvsc: 191, dayVisits: 9, dayActual: 20, dayDvsc: 3, cumVisits: 352, monthActual: 888, cumDvsc: 177, backlogVisits: 10, backlog: 3 },
      { id: 'dv-dl-xhh', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 42, carryOver: 0, planVisits: 0, monthTarget: 0, planDvsc: 0, dayVisits: 1, dayActual: 1, dayDvsc: 0, cumVisits: 19, monthActual: 25, cumDvsc: 4, backlogVisits: 1, backlog: 0 },

      { id: 'dv-tb-t', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Tải', thT10: 1339, carryOver: 31, planVisits: 740, monthTarget: 1463, planDvsc: 416, dayVisits: 61, dayActual: 123, dayDvsc: 0, cumVisits: 820, monthActual: 1574, cumDvsc: 401, backlogVisits: 7, backlog: 29 },
      { id: 'dv-tb-b', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Bus', thT10: 396, carryOver: 7, planVisits: 211, monthTarget: 571, planDvsc: 190, dayVisits: 21, dayActual: 146, dayDvsc: 0, cumVisits: 143, monthActual: 680, cumDvsc: 188, backlogVisits: 0, backlog: 0 },
      { id: 'dv-tb-ds', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Đồng Sơn (TB)', thT10: 784, carryOver: 30, planVisits: 130, monthTarget: 708, planDvsc: 307, dayVisits: 13, dayActual: 90, dayDvsc: 0, cumVisits: 104, monthActual: 770, cumDvsc: 279, backlogVisits: 0, backlog: 0 },
      { id: 'dv-tb-bl', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Bán lẻ PT-VT', thT10: 144, carryOver: 0, planVisits: 0, monthTarget: 258, planDvsc: 0, dayVisits: 0, dayActual: 8, dayDvsc: 0, cumVisits: 0, monthActual: 453, cumDvsc: 0, backlogVisits: 0, backlog: 0 },
      { id: 'dv-tb-sum', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Tổng DVPT TB', isSummary: true, thT10: 2663, carryOver: 68, planVisits: 1081, monthTarget: 3000, planDvsc: 913, dayVisits: 95, dayActual: 367, dayDvsc: 0, cumVisits: 1067, monthActual: 3476, cumDvsc: 868, backlogVisits: 7, backlog: 29 },
      { id: 'dv-tb-xhh', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 2060, carryOver: 68, planVisits: 791, monthTarget: 2350, planDvsc: 757, dayVisits: 76, dayActual: 345, dayDvsc: 0, cumVisits: 819, monthActual: 2905, cumDvsc: 736, backlogVisits: 5, backlog: 27 },
      { id: 'dv-tb-xtx', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 604, carryOver: 0, planVisits: 290, monthTarget: 650, planDvsc: 156, dayVisits: 19, dayActual: 22, dayDvsc: 0, cumVisits: 248, monthActual: 570, cumDvsc: 132, backlogVisits: 2, backlog: 2 },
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
