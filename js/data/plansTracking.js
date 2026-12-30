/**
 * Dữ liệu theo dõi & đánh giá thực hiện Kế hoạch Hàng ngày (chốt 19:00) và Hàng tuần (12:00 Thứ Hai)
 * Nguồn:
 * 1) Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx (Sheet: BC NGÀY (HÀNG NGÀY))
 * 2) BC THEO DÕI THỰC HIỆN HÀNG TUẦN NĂM 2026.xlsx
 */
window.PP = window.PP || {};
window.PP.PLANS_TRACKING = {
  dataVersion: '2026-12-30T17:13:17',
  daily: {
    dataVersion: '2026-12-30T17:13:17',
    syncedAt: '30/12/2026 17:13',
    reportDate: '30/12/2026',
    cutoffTime: '19:00',
    sourceFile: 'Quản trị thực hiện chỉ tiêu Tháng.2026 - Thaco Auto Thanh Hóa.xlsx',
    previousDay: {
      reportDate: '29/12/2026',
      arrays: {
        'Kinh doanh Xe Du lịch': { prevMonthActual: 119, prevContractActual: 140 },
        'Kinh doanh Xe Tải Bus': { prevMonthActual: 43, prevContractActual: 52 },
        'Kinh doanh Xe DL đã QSD': { prevMonthActual: 1, prevContractActual: 2 },
        'Dịch vụ Phụ tùng Du lịch': { prevMonthActual: 5134, prevDvscActual: 1327 },
        'Dịch vụ Phụ tùng Tải Bus': { prevMonthActual: 2398, prevDvscActual: 660 },
      },
    },
    confirmedZeroArrays: [],
    vehicleRows: [
      { id: 'v-kia', group: 'Kinh doanh Xe Du lịch', name: 'KIA', thT10: 27, carryOver: 0, planKhqt: 477, planGdtd: 159, contractTarget: 53, monthTarget: 39, planDkm: 33, dayKhqt: 10, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 1, cumKhqt: 230, cumGdtd: 47, contractActual: 34, monthActual: 28, cumDkm: 34, remKhqt: 519, remGdtd: 10, backlog: 6, xhdNotDkm: 13 },
      { id: 'v-mazda', group: 'Kinh doanh Xe Du lịch', name: 'MAZDA', thT10: 94, carryOver: 1, planKhqt: 1017, planGdtd: 339, contractTarget: 113, monthTarget: 100, planDkm: 99, dayKhqt: 44, dayGdtd: 14, dayContract: 5, dayActual: 1, dayDkm: 3, cumKhqt: 1086, cumGdtd: 191, contractActual: 108, monthActual: 93, cumDkm: 107, remKhqt: 3147, remGdtd: 140, backlog: 13, xhdNotDkm: 48 },
      { id: 'v-peugeot', group: 'Kinh doanh Xe Du lịch', name: 'PEUGEOT', thT10: 1, carryOver: 0, planKhqt: 45, planGdtd: 15, contractTarget: 5, monthTarget: 3, planDkm: 5, dayKhqt: 2, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 60, cumGdtd: 6, contractActual: 2, monthActual: 2, cumDkm: 0, remKhqt: 172, remGdtd: 1, backlog: 0, xhdNotDkm: 2 },
      { id: 'v-bmw', group: 'Kinh doanh Xe Du lịch', name: 'BMW', thT10: 1, carryOver: 2, planKhqt: 27, planGdtd: 9, contractTarget: 3, monthTarget: 2, planDkm: 3, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 11, cumGdtd: 4, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 66, remGdtd: 6, backlog: 2, xhdNotDkm: 0 },
      { id: 'v-dl-sum', group: 'Kinh doanh Xe Du lịch', name: 'Tổng xe DL', isSummary: true, thT10: 123, carryOver: 3, planKhqt: 1566, planGdtd: 522, contractTarget: 174, monthTarget: 144, planDkm: 140, dayKhqt: 56, dayGdtd: 14, dayContract: 5, dayActual: 1, dayDkm: 4, cumKhqt: 1387, cumGdtd: 248, contractActual: 144, monthActual: 123, cumDkm: 141, remKhqt: 3904, remGdtd: 157, backlog: 21, xhdNotDkm: 63 },
      { id: 'v-sr-th', group: 'Kinh doanh Xe Du lịch', name: 'SR Thanh Hóa', isSubRow: true, thT10: 69, carryOver: 3, planKhqt: 855, planGdtd: 285, contractTarget: 95, monthTarget: 85, planDkm: 83, dayKhqt: 39, dayGdtd: 11, dayContract: 2, dayActual: 1, dayDkm: 2, cumKhqt: 995, cumGdtd: 160, contractActual: 84, monthActual: 73, cumDkm: 77, remKhqt: 2906, remGdtd: 131, backlog: 12, xhdNotDkm: 42 },
      { id: 'v-sr-hh', group: 'Kinh doanh Xe Du lịch', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 15, carryOver: 0, planKhqt: 198, planGdtd: 66, contractTarget: 22, monthTarget: 14, planDkm: 14, dayKhqt: 4, dayGdtd: 3, dayContract: 2, dayActual: 0, dayDkm: 0, cumKhqt: 73, cumGdtd: 23, contractActual: 14, monthActual: 10, cumDkm: 16, remKhqt: 162, remGdtd: 7, backlog: 4, xhdNotDkm: 8 },
      { id: 'v-sr-tx', group: 'Kinh doanh Xe Du lịch', name: 'SR Thọ Xuân', isSubRow: true, thT10: 39, carryOver: 0, planKhqt: 513, planGdtd: 171, contractTarget: 57, monthTarget: 45, planDkm: 43, dayKhqt: 13, dayGdtd: 0, dayContract: 1, dayActual: 0, dayDkm: 2, cumKhqt: 319, cumGdtd: 65, contractActual: 46, monthActual: 40, cumDkm: 48, remKhqt: 836, remGdtd: 19, backlog: 5, xhdNotDkm: 13 },

      { id: 'v-tn', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI NHẸ', thT10: 52, carryOver: 0, planKhqt: 298, planGdtd: 98, contractTarget: 50, monthTarget: 47, planDkm: 44, dayKhqt: 43, dayGdtd: 5, dayContract: 0, dayActual: 0, dayDkm: 12, cumKhqt: 275, cumGdtd: 50, contractActual: 36, monthActual: 33, cumDkm: 34, remKhqt: 438, remGdtd: 50, backlog: 3, xhdNotDkm: 3 },
      { id: 'v-tt', group: 'Kinh doanh Xe Tải Bus', name: 'TẢI TRUNG, BEN TRUNG', thT10: 10, carryOver: 0, planKhqt: 113, planGdtd: 28, contractTarget: 14, monthTarget: 14, planDkm: 14, dayKhqt: 8, dayGdtd: 1, dayContract: 1, dayActual: 0, dayDkm: 3, cumKhqt: 53, cumGdtd: 8, contractActual: 7, monthActual: 6, cumDkm: 10, remKhqt: 84, remGdtd: 8, backlog: 1, xhdNotDkm: 0 },
      { id: 'v-tnang', group: 'Kinh doanh Xe Tải Bus', name: 'ĐK, SMRM, TẢI NẶNG', thT10: 1, carryOver: 0, planKhqt: 19, planGdtd: 6, contractTarget: 2, monthTarget: 2, planDkm: 5, dayKhqt: 2, dayGdtd: 2, dayContract: 2, dayActual: 1, dayDkm: 2, cumKhqt: 5, cumGdtd: 5, contractActual: 4, monthActual: 2, cumDkm: 2, remKhqt: 9, remGdtd: 5, backlog: 2, xhdNotDkm: 2 },
      { id: 'v-bus', group: 'Kinh doanh Xe Tải Bus', name: 'BUS & MINI BUS', thT10: 1, carryOver: 0, planKhqt: 14, planGdtd: 2, contractTarget: 1, monthTarget: 1, planDkm: 2, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 1, dayDkm: 0, cumKhqt: 4, cumGdtd: 6, contractActual: 7, monthActual: 3, cumDkm: 0, remKhqt: 14, remGdtd: 6, backlog: 4, xhdNotDkm: 4 },
      { id: 'v-tb-sum', group: 'Kinh doanh Xe Tải Bus', name: 'Tổng xe TB', isSummary: true, thT10: 64, carryOver: 0, planKhqt: 444, planGdtd: 134, contractTarget: 67, monthTarget: 64, planDkm: 65, dayKhqt: 53, dayGdtd: 8, dayContract: 3, dayActual: 2, dayDkm: 17, cumKhqt: 337, cumGdtd: 69, contractActual: 54, monthActual: 44, cumDkm: 46, remKhqt: 545, remGdtd: 69, backlog: 10, xhdNotDkm: 9 },
      { id: 'v-tb-hh', group: 'Kinh doanh Xe Tải Bus', name: 'SR Hoằng Hóa', isSubRow: true, thT10: 59, carryOver: 0, planKhqt: 330, planGdtd: 100, contractTarget: 50, monthTarget: 48, planDkm: 49, dayKhqt: 42, dayGdtd: 8, dayContract: 3, dayActual: 2, dayDkm: 17, cumKhqt: 235, cumGdtd: 55, contractActual: 43, monthActual: 34, cumDkm: 43, remKhqt: 336, remGdtd: 55, backlog: 9, xhdNotDkm: 8 },
      { id: 'v-tb-tx', group: 'Kinh doanh Xe Tải Bus', name: 'SR Thọ Xuân', isSubRow: true, thT10: 5, carryOver: 0, planKhqt: 114, planGdtd: 34, contractTarget: 17, monthTarget: 16, planDkm: 16, dayKhqt: 11, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 102, cumGdtd: 14, contractActual: 11, monthActual: 10, cumDkm: 3, remKhqt: 209, remGdtd: 14, backlog: 1, xhdNotDkm: 1 },

      { id: 'v-qsd-kia', group: 'Kinh doanh Xe DL đã QSD', name: 'KIA (QSD)', thT10: 1, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 1, monthActual: 1, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-maz', group: 'Kinh doanh Xe DL đã QSD', name: 'MAZDA (QSD)', thT10: 2, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 2, monthTarget: 2, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 2, monthActual: 1, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 1, xhdNotDkm: 0 },
      { id: 'v-qsd-pg', group: 'Kinh doanh Xe DL đã QSD', name: 'PEUGEOT (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 0, monthTarget: 0, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-bmw', group: 'Kinh doanh Xe DL đã QSD', name: 'BMW (QSD)', thT10: 0, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 1, monthTarget: 1, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 0, monthActual: 0, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 0, xhdNotDkm: 0 },
      { id: 'v-qsd-sum', group: 'Kinh doanh Xe DL đã QSD', name: 'Tổng xe DL đã QSD', isSummary: true, thT10: 3, carryOver: 0, planKhqt: 0, planGdtd: 0, contractTarget: 5, monthTarget: 5, planDkm: 0, dayKhqt: 0, dayGdtd: 0, dayContract: 0, dayActual: 0, dayDkm: 0, cumKhqt: 0, cumGdtd: 0, contractActual: 3, monthActual: 2, cumDkm: 0, remKhqt: 0, remGdtd: 0, backlog: 1, xhdNotDkm: 0 },
    ],
    dvptRows: [
      { id: 'dv-dl-kia', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Kia', thT10: 394, carryOver: 4, planVisits: 285, monthTarget: 474, planDvsc: 88, dayVisits: 6, dayActual: 9, dayDvsc: 4, cumVisits: 265, monthActual: 521, cumDvsc: 104, backlogVisits: 7, backlog: 69 },
      { id: 'dv-dl-maz', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Mazda', thT10: 2214, carryOver: 8, planVisits: 1587, monthTarget: 2711, planDvsc: 581, dayVisits: 44, dayActual: 86, dayDvsc: 25, cumVisits: 1122, monthActual: 2574, cumDvsc: 615, backlogVisits: 48, backlog: 201 },
      { id: 'dv-dl-pg', group: 'Dịch vụ Phụ tùng Du lịch', name: 'MGĐ Peugeot - BMW', thT10: 828, carryOver: 7, planVisits: 411, monthTarget: 935, planDvsc: 223, dayVisits: 11, dayActual: 56, dayDvsc: 5, cumVisits: 292, monthActual: 949, cumDvsc: 202, backlogVisits: 14, backlog: 75 },
      { id: 'dv-dl-ds', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Đồng sơn', thT10: 1086, carryOver: 221, planVisits: 317, monthTarget: 1713, planDvsc: 543, dayVisits: 4, dayActual: 19, dayDvsc: 18, cumVisits: 160, monthActual: 1250, cumDvsc: 450, backlogVisits: 31, backlog: 212 },
      { id: 'dv-dl-sum', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Tổng DVPT DL', isSummary: true, thT10: 4522, carryOver: 240, planVisits: 2600, monthTarget: 5834, planDvsc: 1435, dayVisits: 65, dayActual: 171, dayDvsc: 51, cumVisits: 1839, monthActual: 5294, cumDvsc: 1371, backlogVisits: 100, backlog: 557 },
      { id: 'dv-dl-xth', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thanh Hóa', isSubRow: true, thT10: 3802, carryOver: 237, planVisits: 2185, monthTarget: 5020, planDvsc: 1244, dayVisits: 57, dayActual: 162, dayDvsc: 49, cumVisits: 1507, monthActual: 4597, cumDvsc: 1203, backlogVisits: 81, backlog: 421 },
      { id: 'dv-dl-xtx', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 745, carryOver: 3, planVisits: 415, monthTarget: 814, planDvsc: 191, dayVisits: 9, dayActual: 20, dayDvsc: 3, cumVisits: 330, monthActual: 722, cumDvsc: 164, backlogVisits: 18, backlog: 136 },
      { id: 'dv-dl-xhh', group: 'Dịch vụ Phụ tùng Du lịch', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 42, carryOver: 0, planVisits: 0, monthTarget: 0, planDvsc: 0, dayVisits: 1, dayActual: 1, dayDvsc: 0, cumVisits: 19, monthActual: 25, cumDvsc: 4, backlogVisits: 1, backlog: 0 },

      { id: 'dv-tb-t', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Tải', thT10: 1339, carryOver: 31, planVisits: 740, monthTarget: 1463, planDvsc: 416, dayVisits: 19, dayActual: 54, dayDvsc: 6.2, cumVisits: 689, monthActual: 1415, cumDvsc: 352, backlogVisits: 54, backlog: 176 },
      { id: 'dv-tb-b', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'MGĐ Bus', thT10: 396, carryOver: 7, planVisits: 211, monthTarget: 571, planDvsc: 190, dayVisits: 15, dayActual: 72, dayDvsc: 45, cumVisits: 134, monthActual: 505, cumDvsc: 195, backlogVisits: 14, backlog: 90 },
      { id: 'dv-tb-ds', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Đồng Sơn (TB)', thT10: 784, carryOver: 30, planVisits: 130, monthTarget: 708, planDvsc: 307, dayVisits: 7, dayActual: 124, dayDvsc: 17.3, cumVisits: 95, monthActual: 591, cumDvsc: 181, backlogVisits: 20, backlog: 200 },
      { id: 'dv-tb-bl', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Bán lẻ PT-VT', thT10: 144, carryOver: 0, planVisits: 0, monthTarget: 258, planDvsc: 0, dayVisits: 0, dayActual: 360, dayDvsc: 0, cumVisits: 0, monthActual: 499, cumDvsc: 0, backlogVisits: 0, backlog: 0 },
      { id: 'dv-tb-sum', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Tổng DVPT TB', isSummary: true, thT10: 2663, carryOver: 68, planVisits: 1081, monthTarget: 3000, planDvsc: 913, dayVisits: 41, dayActual: 610, dayDvsc: 68.5, cumVisits: 918, monthActual: 3008, cumDvsc: 729, backlogVisits: 88, backlog: 466 },
      { id: 'dv-tb-xhh', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Hoằng Hóa', isSubRow: true, thT10: 2060, carryOver: 68, planVisits: 791, monthTarget: 2350, planDvsc: 757, dayVisits: 36, dayActual: 598, dayDvsc: 65.9, cumVisits: 699, monthActual: 2488, cumDvsc: 611, backlogVisits: 12, backlog: 22 },
      { id: 'dv-tb-xtx', group: 'Dịch vụ Phụ tùng Tải Bus', name: 'Xưởng Thọ Xuân', isSubRow: true, thT10: 604, carryOver: 0, planVisits: 290, monthTarget: 650, planDvsc: 156, dayVisits: 5, dayActual: 12, dayDvsc: 2.6, cumVisits: 219, monthActual: 521, cumDvsc: 118, backlogVisits: 76, backlog: 444 },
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
