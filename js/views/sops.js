(function (PP) {
  const { escapeHtml } = PP.md;
  const { closeModal, openModal, renderTag } = PP.ui;

  const SCOPES = ['Tất cả văn bản', 'Văn phòng Điều hành - VPĐH', 'THACO AUTO Thanh Hóa'];
  const DOMAIN_ORDER = [
    'Tất cả mảng',
    'Kinh doanh xe DL',
    'Kinh doanh xe QSD',
    'DV&PT xe DL',
    'Kinh doanh xe Tải bus',
    'DV&PT xe Tải bus',
    'Tài chính Kế toán',
    'Nhân sự',
    'Kế hoạch',
    'Marketing-VHTT',
    'Hành chính',
    'Kho xe & GNVC',
    'Quản lý chất lượng',
    'XDCB & Layout vận hành',
    'Ủy quyền & ĐKKD',
  ];
  const DOC_TYPES = ['Tất cả loại VB', 'Quy định', 'Quy trình / SOP', 'Thông báo', 'Hướng dẫn', 'Ủy quyền', 'Pháp lý / ĐKKD', 'Khác'];
  const ALL_YEARS = 'Tất cả năm';
  const NO_YEAR = 'Chưa rõ năm';
  const PAGE_SIZE = 50;

  const state = {
    scope: 'Tất cả văn bản',
    domain: 'Tất cả mảng',
    docType: 'Tất cả loại VB',
    year: ALL_YEARS,
    search: '',
    page: 1,
  };

  function extractIssuedYears(issuedDate) {
    const str = String(issuedDate || '').trim();
    if (!str) return [];
    const matches = str.match(/(?:^|[^\d])((?:19|20)\d{2})(?=$|[^\d])/g);
    if (!matches) return [];
    const years = new Set();
    matches.forEach((m) => {
      const y = m.match(/(19|20)\d{2}/);
      if (y) years.add(y[0]);
    });
    return Array.from(years);
  }

  function matchesBaseFilters(s, q) {
    if (state.scope !== 'Tất cả văn bản' && s.scope !== state.scope) return false;
    const dom = s.domain || s.dept;
    if (state.domain !== 'Tất cả mảng' && dom !== state.domain) return false;
    if (state.docType !== 'Tất cả loại VB' && s.docType !== state.docType) return false;
    if (q) {
      const hay = `${s.number} ${s.title} ${s.summary || ''} ${dom} ${s.issuerLevel || ''} ${s.notes || ''} ${s.issuedDate || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function matchesYearFilter(s, year) {
    if (year === ALL_YEARS) return true;
    const years = extractIssuedYears(s.issuedDate);
    if (year === NO_YEAR) return years.length === 0;
    return years.includes(year);
  }

  function deriveDownloadUrl(url) {
    if (!url) return '';
    let m = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/);
    if (m) return `https://drive.google.com/uc?export=download&id=${m[1]}`;
    m = url.match(/drive\.google\.com\/open\?id=([^&#]+)/);
    if (m) return `https://drive.google.com/uc?export=download&id=${m[1]}`;
    m = url.match(/docs\.google\.com\/spreadsheets\/d\/([^/?#]+)/);
    if (m) return `https://docs.google.com/spreadsheets/d/${m[1]}/export?format=xlsx`;
    m = url.match(/docs\.google\.com\/(document|presentation)\/d\/([^/?#]+)/);
    if (m) return `https://docs.google.com/${m[1]}/d/${m[2]}/export?format=pdf`;
    return url;
  }

  function getAttachments(s) {
    if (Array.isArray(s.attachments) && s.attachments.length) return s.attachments;
    if (s.driveUrl) {
      return [{ label: 'Tài liệu', viewUrl: s.driveUrl, downloadUrl: s.downloadUrl || deriveDownloadUrl(s.driveUrl) }];
    }
    return [];
  }

  function getFiltered(sops) {
    const q = state.search.trim().toLowerCase();
    return sops.filter((s) => matchesBaseFilters(s, q) && matchesYearFilter(s, state.year));
  }

  function getTodayDMY() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}/${d.getFullYear()}`;
  }

  function renderSelectOptions(options, currentVal) {
    const val = String(currentVal || '').trim();
    const list = val && !options.includes(val) ? [val, ...options] : options;
    return list
      .map((opt) => `<option value="${escapeHtml(opt)}" ${opt === val ? 'selected' : ''}>${escapeHtml(opt)}</option>`)
      .join('');
  }

  function renderAttachmentButtons(s) {
    const atts = getAttachments(s);
    const editBtn = `<button type="button" class="btn btn-sm" data-edit-sop="${escapeHtml(s.id)}" data-stop-row title="Chỉnh sửa thông tin văn bản">✏️ Sửa</button>`;
    if (!atts.length) {
      return `
        <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
          <span style="font-size:12px; color:var(--text-faint);">Chưa có link</span>
          ${editBtn}
        </div>
      `;
    }
    return atts
      .map((att, idx) => {
        const labelPrefix = atts.length > 1 ? `${escapeHtml(att.label)}: ` : '';
        return `
          <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap; ${idx > 0 ? 'margin-top:4px;' : ''}">
            <a href="${escapeHtml(att.viewUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" data-stop-row title="Mở xem tài liệu trên Google Drive/Docs">${labelPrefix}Mở xem</a>
            <a href="${escapeHtml(att.downloadUrl || att.viewUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue btn-sm" data-stop-row title="Tải trực tiếp file đính kèm">⬇ Tải về</a>
            ${idx === 0 ? editBtn : ''}
          </div>
        `;
      })
      .join('');
  }

  function render(ctx) {
    const all = ctx.data.sops;
    const q = state.search.trim().toLowerCase();
    const baseForYear = all.filter((s) => matchesBaseFilters(s, q));
    const filtered = baseForYear.filter((s) => matchesYearFilter(s, state.year));
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = 1;
    const startIdx = (state.page - 1) * PAGE_SIZE;
    const paged = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    const vpdhCount = all.filter((s) => s.scope === 'Văn phòng Điều hành - VPĐH').length;
    const localCount = all.filter((s) => s.scope === 'THACO AUTO Thanh Hóa').length;

    const existingDomains = new Set(all.map((s) => s.domain || s.dept));
    const domainList = DOMAIN_ORDER.filter((d) => d === 'Tất cả mảng' || existingDomains.has(d));

    const yearCounts = new Map();
    let noYearCount = 0;
    baseForYear.forEach((s) => {
      const years = extractIssuedYears(s.issuedDate);
      if (!years.length) {
        noYearCount += 1;
      } else {
        years.forEach((y) => yearCounts.set(y, (yearCounts.get(y) || 0) + 1));
      }
    });
    const sortedYears = Array.from(yearCounts.keys()).sort((a, b) => Number(b) - Number(a));
    if (state.year !== ALL_YEARS && state.year !== NO_YEAR && !yearCounts.has(state.year)) {
      sortedYears.push(state.year);
      sortedYears.sort((a, b) => Number(b) - Number(a));
    }
    const yearOptions = [
      { value: ALL_YEARS, label: `${ALL_YEARS} (${baseForYear.length})` },
      ...sortedYears.map((y) => ({ value: y, label: `Năm ${y} (${yearCounts.get(y) || 0})` })),
      ...(noYearCount > 0 || state.year === NO_YEAR ? [{ value: NO_YEAR, label: `${NO_YEAR} (${noYearCount})` }] : []),
    ];
    const hasActiveFilter =
      state.scope !== 'Tất cả văn bản' ||
      state.domain !== 'Tất cả mảng' ||
      state.docType !== 'Tất cả loại VB' ||
      state.year !== ALL_YEARS ||
      Boolean(q);

    return `
      <div class="module-header">
        <div class="module-header-left">
          <div class="module-icon-box" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
          </div>
          <div>
            <h1 class="page-title">Hệ thống Quy trình Quy định theo Mảng hoạt động</h1>
            <p class="page-subtitle">Đồng bộ từ Google Sheets THACO AUTO Thanh Hóa — hỗ trợ lọc theo mảng, tra cứu nhanh và tải trực tiếp file đính kèm.</p>
          </div>
        </div>
        <div class="toolbar-group">
          <button id="config-gsheet-btn" class="btn" type="button">🔗 Mở Google Sheets gốc</button>
          <button id="add-sop-btn" class="btn btn-blue" type="button">+ Thêm văn bản</button>
        </div>
      </div>

      <div class="subtab-bar">
        ${SCOPES.map((sc) => {
          const count = sc === 'Tất cả văn bản' ? all.length : sc.includes('VPĐH') ? vpdhCount : localCount;
          return `<button type="button" class="subtab-btn ${state.scope === sc ? 'active' : ''}" data-scope="${escapeHtml(sc)}">${escapeHtml(sc)} (${count})</button>`;
        }).join('')}
      </div>

      <div style="font-size:11.5px; font-weight:700; color:var(--text-faint); text-transform:uppercase; margin-bottom:6px;">Lọc theo Mảng hoạt động (${domainList.length - 1} mảng)</div>
      <div class="pill-bar">
        ${domainList
          .map((d) => {
            const c = d === 'Tất cả mảng' ? all.length : all.filter((s) => (s.domain || s.dept) === d).length;
            return `<button type="button" class="filter-pill ${state.domain === d ? 'active' : ''}" data-domain="${escapeHtml(d)}">${escapeHtml(d)} (${c})</button>`;
          })
          .join('')}
      </div>

      <div style="font-size:11.5px; font-weight:700; color:var(--text-faint); text-transform:uppercase; margin-bottom:6px;">Lọc theo Thời gian phát hành (Năm ban hành)</div>
      <div class="pill-bar">
        ${yearOptions
          .map(
            (opt) =>
              `<button type="button" class="filter-pill ${state.year === opt.value ? 'active' : ''}" data-year="${escapeHtml(opt.value)}">${escapeHtml(opt.label)}</button>`
          )
          .join('')}
      </div>

      <div class="toolbar">
        <div class="pill-bar" style="margin-bottom:0;">
          ${DOC_TYPES.map((t) => `<button type="button" class="filter-pill ${state.docType === t ? 'active' : ''}" data-doctype="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('')}
        </div>
        <input id="sop-search" class="input" type="search" placeholder="Tìm tên văn bản, số hiệu, ngày BH, ghi chú..." value="${escapeHtml(state.search)}" style="min-width:250px;" />
      </div>

      <div class="toolbar" style="margin-bottom:10px;">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:12.5px; color:var(--text-muted);">
          <span>
            Hiển thị <strong>${paged.length}</strong> mục (${startIdx + (paged.length ? 1 : 0)}–${startIdx + paged.length}) trong tổng số <strong>${filtered.length}</strong> / ${all.length} văn bản${state.year !== ALL_YEARS ? ` • <strong style="color:var(--accent);">${state.year === NO_YEAR ? NO_YEAR : `Năm ${escapeHtml(state.year)}`}</strong>` : ''}
          </span>
          ${hasActiveFilter ? `<button type="button" id="sop-reset-filters" class="btn btn-sm" style="padding:2px 8px; font-size:11.5px;">✕ Xóa bộ lọc</button>` : ''}
        </div>
        ${
          totalPages > 1
            ? `
          <div class="toolbar-group">
            <button type="button" class="btn btn-sm" data-sop-page="${state.page - 1}" ${state.page <= 1 ? 'disabled' : ''}>← Trước</button>
            <span class="mono" style="font-size:12px;">Trang ${state.page} / ${totalPages}</span>
            <button type="button" class="btn btn-sm" data-sop-page="${state.page + 1}" ${state.page >= totalPages ? 'disabled' : ''}>Sau →</button>
          </div>
        `
            : ''
        }
      </div>

      <div class="table-wrap">
        <table class="notion-table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Số hiệu</th>
              <th>Tên văn bản &amp; Ghi chú</th>
              <th>Mảng hoạt động</th>
              <th>Cấp phê duyệt</th>
              <th>Ngày BH</th>
              <th>Link đính kèm / Tải về</th>
            </tr>
          </thead>
          <tbody>
            ${
              paged.length
                ? paged
                    .map(
                      (s, idx) => `
                  <tr data-open-sop="${escapeHtml(s.id)}" style="cursor:pointer;">
                    <td class="mono">${startIdx + idx + 1}</td>
                    <td style="white-space:nowrap;"><span class="code-pill">${escapeHtml(s.number)}</span></td>
                    <td style="min-width:270px;">
                      <div style="display:flex; gap:6px; align-items:center; margin-bottom:3px; flex-wrap:wrap;">
                        ${renderTag(s.docType)}
                        <strong>${escapeHtml(s.title)}</strong>
                      </div>
                      ${s.notes ? `<div class="row-sub">Ghi chú: ${escapeHtml(s.notes)}</div>` : ''}
                    </td>
                    <td style="white-space:nowrap;"><span class="tag tag-gray">${escapeHtml(s.domain || s.dept)}</span></td>
                    <td style="font-size:12.5px;">${escapeHtml(s.approver || s.issuerLevel)}</td>
                    <td class="mono" style="white-space:nowrap;">${escapeHtml(s.issuedDate || '—')}</td>
                    <td style="min-width:155px;">${renderAttachmentButtons(s)}</td>
                  </tr>
                `
                    )
                    .join('')
                : `<tr><td colspan="7" style="text-align:center; padding:28px; color:var(--text-muted);">Không có văn bản nào khớp điều kiện lọc.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;
  }

  function renderAttachmentEditRow(att) {
    return `
      <div class="sop-att-row" style="display:grid; grid-template-columns:130px 1fr auto; gap:6px; align-items:center; margin-bottom:6px;">
        <input type="text" class="input sop-att-label" placeholder="Nhãn (VD: Tài liệu)" value="${escapeHtml(att.label || 'Tài liệu')}" />
        <input type="url" class="input sop-att-url" placeholder="https://drive.google.com/..." value="${escapeHtml(att.viewUrl || '')}" />
        <button type="button" class="btn btn-sm sop-att-del" title="Xóa liên kết này" style="color:var(--tag-red-text);">✕</button>
      </div>
    `;
  }

  function openSopEditor(ctx, sopId) {
    const s = ctx.data.sops.find((item) => item.id === sopId);
    if (!s) return;
    const atts = getAttachments(s);
    const scopeOptions = SCOPES.filter((sc) => sc !== 'Tất cả văn bản');
    const domainOptions = DOMAIN_ORDER.filter((d) => d !== 'Tất cả mảng');
    const typeOptions = DOC_TYPES.filter((t) => t !== 'Tất cả loại VB');

    const html = `
      <form id="sop-edit-form" class="form-grid">
        <div class="form-row-2">
          <div class="form-field">
            <label for="se-num">Số hiệu văn bản</label>
            <input id="se-num" class="input" value="${escapeHtml(s.number || '')}" placeholder="VD: 18/2026/QT-TH" />
          </div>
          <div class="form-field">
            <label for="se-type">Loại văn bản</label>
            <select id="se-type" class="select">
              ${renderSelectOptions(typeOptions, s.docType)}
            </select>
          </div>
        </div>
        <div class="form-field">
          <label for="se-title">Tên văn bản / Quy trình</label>
          <input id="se-title" class="input" required value="${escapeHtml(s.title || '')}" />
        </div>
        <div class="form-field">
          <label for="se-notes">Ghi chú / Tóm tắt nội dung</label>
          <textarea id="se-notes" class="textarea" rows="3" placeholder="Nhập ghi chú hoặc tóm tắt nội dung văn bản...">${escapeHtml(s.notes || s.summary || '')}</textarea>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="se-domain">Mảng hoạt động</label>
            <select id="se-domain" class="select">
              ${renderSelectOptions(domainOptions, s.domain || s.dept)}
            </select>
          </div>
          <div class="form-field">
            <label for="se-approver">Cấp phê duyệt</label>
            <input id="se-approver" class="input" value="${escapeHtml(s.approver || s.issuerLevel || '')}" placeholder="VD: Ban Giám đốc Công ty / Theo phân cấp" />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="se-date">Ngày ban hành</label>
            <input id="se-date" class="input" value="${escapeHtml(s.issuedDate || '')}" placeholder="VD: 30/11/2026 hoặc T05/2025" />
          </div>
          <div class="form-field">
            <label for="se-scope">Phạm vi áp dụng</label>
            <select id="se-scope" class="select">
              ${renderSelectOptions(scopeOptions, s.scope)}
            </select>
          </div>
        </div>

        <div class="roi-box">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
            <div class="roi-title" style="margin-bottom:0;">Tệp &amp; Liên kết đính kèm</div>
            <button type="button" id="se-add-att" class="btn btn-sm">+ Thêm link đính kèm</button>
          </div>
          <div id="se-att-list">
            ${atts.length ? atts.map((att) => renderAttachmentEditRow(att)).join('') : renderAttachmentEditRow({ label: 'Tài liệu', viewUrl: '' })}
          </div>
        </div>

        <div class="form-actions" style="justify-content:space-between;">
          <button type="button" id="se-del-btn" class="btn" style="color:var(--tag-red-text);">Xóa văn bản</button>
          <div style="display:flex; gap:8px;">
            <button type="button" id="se-cancel-btn" class="btn">Hủy</button>
            <button type="submit" class="btn btn-blue">💾 Lưu cập nhật</button>
          </div>
        </div>
      </form>
    `;

    openModal('Chỉnh sửa Văn bản Quản trị', html, (body) => {
      const attListEl = body.querySelector('#se-att-list');

      const bindDelButtons = () => {
        attListEl.querySelectorAll('.sop-att-del').forEach((btn) => {
          btn.onclick = () => {
            btn.closest('.sop-att-row')?.remove();
          };
        });
      };
      bindDelButtons();

      body.querySelector('#se-add-att').addEventListener('click', () => {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = renderAttachmentEditRow({ label: 'Tài liệu', viewUrl: '' }).trim();
        attListEl.appendChild(wrapper.firstElementChild);
        bindDelButtons();
      });

      body.querySelector('#se-cancel-btn').addEventListener('click', () => openSopDetail(ctx, sopId));

      body.querySelector('#se-del-btn').addEventListener('click', () => {
        if (!window.confirm(`Xác nhận xóa văn bản "${s.title}"?`)) return;
        ctx.data.sops = ctx.data.sops.filter((x) => x.id !== s.id);
        ctx.commit('Đã xóa văn bản');
        closeModal();
      });

      body.querySelector('#sop-edit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const domain = body.querySelector('#se-domain').value;
        const scope = body.querySelector('#se-scope').value;
        const approver = body.querySelector('#se-approver').value.trim();
        const notesText = body.querySelector('#se-notes').value.trim();
        const numberVal = body.querySelector('#se-num').value.trim() || '-';

        const nextAtts = [];
        attListEl.querySelectorAll('.sop-att-row').forEach((row) => {
          const viewUrl = row.querySelector('.sop-att-url').value.trim();
          if (!viewUrl) return;
          const label = row.querySelector('.sop-att-label').value.trim() || 'Tài liệu';
          nextAtts.push({
            label,
            viewUrl,
            downloadUrl: deriveDownloadUrl(viewUrl),
          });
        });

        const updated = {
          ...s,
          number: numberVal,
          title: body.querySelector('#se-title').value.trim(),
          docType: body.querySelector('#se-type').value,
          domain,
          dept: domain,
          scope,
          approver: approver || 'Theo phân cấp',
          issuerLevel: approver || scope,
          issuedDate: body.querySelector('#se-date').value.trim(),
          notes: notesText,
          summary: notesText || `Tài liệu thuộc mảng ${domain}`,
          attachments: nextAtts,
          driveUrl: nextAtts[0]?.viewUrl || '',
          downloadUrl: nextAtts[0]?.downloadUrl || '',
        };

        ctx.data.sops = ctx.data.sops.map((item) => (item.id === s.id ? updated : item));
        ctx.commit(`Đã cập nhật văn bản: ${updated.title}`);
        openSopDetail(ctx, s.id);
      });
    });
  }

  function openSopDetail(ctx, sopId) {
    const s = ctx.data.sops.find((item) => item.id === sopId);
    if (!s) return;
    const atts = getAttachments(s);

    const html = `
      <div class="form-grid">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; flex-wrap:wrap;">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="code-pill">${escapeHtml(s.number)}</span>
            <span class="tag tag-gray">${escapeHtml(s.domain || s.dept)}</span>
            ${renderTag(s.docType)}
            <span class="tag tag-blue">${escapeHtml(s.scope)}</span>
          </div>
          <button type="button" id="sop-edit-top-btn" class="btn btn-sm">✏️ Chỉnh sửa</button>
        </div>
        <h3 style="margin:4px 0 0; font-size:17px;">${escapeHtml(s.title)}</h3>
        <div class="roi-box" data-quick-edit title="Nhấn để chỉnh sửa thông tin văn bản" style="cursor:pointer;">
          <div class="roi-title">Ghi chú / Tóm tắt nội dung</div>
          <div style="color:var(--text-secondary); line-height:1.55;">${escapeHtml(s.notes || s.summary || 'Tài liệu áp dụng theo quy định hiện hành.')}</div>
        </div>
        <div class="form-row-2">
          <div class="roi-box" data-quick-edit title="Nhấn để chỉnh sửa" style="cursor:pointer;">
            <div class="roi-title">Mảng hoạt động</div>
            <div style="font-weight:600;">${escapeHtml(s.domain || s.dept)}</div>
          </div>
          <div class="roi-box" data-quick-edit title="Nhấn để chỉnh sửa" style="cursor:pointer;">
            <div class="roi-title">Cấp phê duyệt</div>
            <div style="font-weight:600;">${escapeHtml(s.approver || s.issuerLevel)}</div>
          </div>
          <div class="roi-box" data-quick-edit title="Nhấn để chỉnh sửa" style="cursor:pointer;">
            <div class="roi-title">Ngày ban hành</div>
            <div class="mono" style="font-weight:600;">${escapeHtml(s.issuedDate || '—')}</div>
          </div>
          <div class="roi-box" data-quick-edit title="Nhấn để chỉnh sửa" style="cursor:pointer;">
            <div class="roi-title">Phạm vi áp dụng</div>
            <div style="font-weight:600;">${escapeHtml(s.scope)}</div>
          </div>
        </div>

        <div class="roi-box">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
            <div class="roi-title" style="margin-bottom:0;">Tệp &amp; Liên kết đính kèm (${atts.length})</div>
            <button type="button" class="btn btn-sm" data-quick-edit style="padding:2px 8px; font-size:11.5px;">✏️ Sửa link</button>
          </div>
          ${
            atts.length
              ? atts
                  .map(
                    (att) => `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; padding:6px 0; border-bottom:1px solid var(--border-subtle);">
                  <span style="font-weight:600;">📎 ${escapeHtml(att.label)}</span>
                  <div style="display:flex; gap:6px;">
                    <a href="${escapeHtml(att.viewUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">Mở xem</a>
                    <a href="${escapeHtml(att.downloadUrl || att.viewUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue btn-sm">⬇ Tải xuống</a>
                  </div>
                </div>
              `
                  )
                  .join('')
              : `<div style="color:var(--text-muted);">Văn bản này chưa có link đính kèm trên bảng tính.</div>`
          }
        </div>

        <div class="form-actions" style="justify-content:space-between;">
          <button type="button" id="sop-del-btn" class="btn" style="color:var(--tag-red-text);">Xóa văn bản</button>
          <div style="display:flex; gap:8px;">
            <button type="button" id="sop-edit-btn" class="btn">✏️ Chỉnh sửa</button>
            <button type="button" id="sop-close-btn" class="btn btn-blue">Đóng</button>
          </div>
        </div>
      </div>
    `;

    openModal('Chi tiết Văn bản Quản trị', html, (body) => {
      body.querySelector('#sop-close-btn').addEventListener('click', closeModal);
      body.querySelector('#sop-edit-btn').addEventListener('click', () => openSopEditor(ctx, s.id));
      body.querySelector('#sop-edit-top-btn').addEventListener('click', () => openSopEditor(ctx, s.id));
      body.querySelectorAll('[data-quick-edit]').forEach((el) => {
        el.addEventListener('click', () => openSopEditor(ctx, s.id));
      });
      body.querySelector('#sop-del-btn').addEventListener('click', () => {
        if (!window.confirm(`Xác nhận xóa văn bản "${s.title}"?`)) return;
        ctx.data.sops = ctx.data.sops.filter((x) => x.id !== s.id);
        ctx.commit('Đã xóa văn bản');
        closeModal();
      });
    });
  }

  function openSopCreator(ctx) {
    const html = `
      <form id="sop-create-form" class="form-grid">
        <div class="form-row-2">
          <div class="form-field">
            <label for="sf-num">Số hiệu văn bản</label>
            <input id="sf-num" class="input" required placeholder="VD: 18/2026/QT-TH" />
          </div>
          <div class="form-field">
            <label for="sf-scope">Phạm vi ban hành</label>
            <select id="sf-scope" class="select">
              <option value="THACO AUTO Thanh Hóa">THACO AUTO Thanh Hóa</option>
              <option value="Văn phòng Điều hành - VPĐH">Văn phòng Điều hành - VPĐH</option>
            </select>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="sf-domain">Mảng hoạt động</label>
            <select id="sf-domain" class="select">
              ${DOMAIN_ORDER.filter((d) => d !== 'Tất cả mảng')
                .map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="sf-type">Loại văn bản</label>
            <select id="sf-type" class="select">
              ${DOC_TYPES.filter((t) => t !== 'Tất cả loại VB')
                .map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="form-field">
          <label for="sf-title">Tên văn bản / Quy trình</label>
          <input id="sf-title" class="input" required />
        </div>
        <div class="form-field">
          <label for="sf-summary">Ghi chú / Tóm tắt nội dung</label>
          <textarea id="sf-summary" class="textarea" rows="2"></textarea>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="sf-date">Ngày ban hành</label>
            <input id="sf-date" class="input" placeholder="dd/mm/yyyy" value="${escapeHtml(getTodayDMY())}" required />
          </div>
          <div class="form-field">
            <label for="sf-approver">Cấp phê duyệt</label>
            <input id="sf-approver" class="input" placeholder="VD: Ban Giám đốc Công ty" value="Ban Giám đốc Công ty" />
          </div>
        </div>
        <div class="form-field">
          <label for="sf-drive">Link Google Drive / File đính kèm</label>
          <input id="sf-drive" class="input" type="url" placeholder="https://drive.google.com/..." />
        </div>
        <div class="form-actions">
          <button type="button" id="sf-cancel" class="btn">Hủy</button>
          <button type="submit" class="btn btn-blue">Lưu văn bản</button>
        </div>
      </form>
    `;

    openModal('Văn bản / Quy trình mới', html, (body) => {
      body.querySelector('#sf-cancel').addEventListener('click', closeModal);
      body.querySelector('#sop-create-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const url = body.querySelector('#sf-drive').value.trim();
        const dl = deriveDownloadUrl(url);
        const domain = body.querySelector('#sf-domain').value;
        const item = {
          id: `vb-${Date.now()}`,
          number: body.querySelector('#sf-num').value.trim(),
          scope: body.querySelector('#sf-scope').value,
          domain,
          dept: domain,
          docType: body.querySelector('#sf-type').value,
          title: body.querySelector('#sf-title').value.trim(),
          notes: body.querySelector('#sf-summary').value.trim(),
          summary: body.querySelector('#sf-summary').value.trim() || `Tài liệu thuộc mảng ${domain}`,
          issuerLevel: body.querySelector('#sf-scope').value,
          approver: body.querySelector('#sf-approver').value.trim() || 'Ban Giám đốc Công ty',
          issuedDate: body.querySelector('#sf-date').value.trim(),
          driveUrl: url,
          downloadUrl: dl,
          attachments: url ? [{ label: 'TÀI LIỆU', viewUrl: url, downloadUrl: dl }] : [],
        };
        ctx.data.sops.unshift(item);
        ctx.commit(`Đã thêm văn bản ${item.number}`);
        closeModal();
      });
    });
  }

  function bind(container, ctx) {
    container.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scope = btn.getAttribute('data-scope');
        state.page = 1;
        ctx.rerender();
      });
    });
    container.querySelectorAll('[data-domain]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.domain = btn.getAttribute('data-domain');
        state.page = 1;
        ctx.rerender();
      });
    });
    container.querySelectorAll('[data-doctype]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.docType = btn.getAttribute('data-doctype');
        state.page = 1;
        ctx.rerender();
      });
    });
    container.querySelectorAll('[data-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.getAttribute('data-year');
        state.year = picked !== ALL_YEARS && state.year === picked ? ALL_YEARS : picked;
        state.page = 1;
        ctx.rerender();
      });
    });
    container.querySelector('#sop-reset-filters')?.addEventListener('click', () => {
      state.scope = 'Tất cả văn bản';
      state.domain = 'Tất cả mảng';
      state.docType = 'Tất cả loại VB';
      state.year = ALL_YEARS;
      state.search = '';
      state.page = 1;
      ctx.rerender();
    });
    container.querySelector('#sop-search')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      state.page = 1;
      ctx.rerender();
    });
    container.querySelectorAll('[data-sop-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = Number(btn.getAttribute('data-sop-page'));
        if (next >= 1) {
          state.page = next;
          ctx.rerender();
        }
      });
    });
    container.querySelectorAll('[data-stop-row]').forEach((el) => {
      el.addEventListener('click', (e) => e.stopPropagation());
    });
    container.querySelectorAll('[data-edit-sop]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openSopEditor(ctx, btn.getAttribute('data-edit-sop'));
      });
    });
    container.querySelectorAll('[data-open-sop]').forEach((row) => {
      row.addEventListener('click', () => openSopDetail(ctx, row.getAttribute('data-open-sop')));
    });
    container.querySelector('#add-sop-btn')?.addEventListener('click', () => openSopCreator(ctx));
    container.querySelector('#config-gsheet-btn')?.addEventListener('click', () => {
      if (ctx.data.meta.googleSheetUrl) {
        window.open(ctx.data.meta.googleSheetUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  PP.views = PP.views || {};
  PP.views.sops = { render, bind, openSopCreator };
})((window.PP = window.PP || {}));
