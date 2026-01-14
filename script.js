const tableData = [
  {
    id: 48,
    direction: "ЦСО",
    request: { type: "request", text: "Запросить" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "НАУЧНО-ПРОИЗВОДСТВЕННАЯ БИОПРОДУКЦИЯ 'РАЗВЛЕЧЕНИЯ АВОДА'",
    inn: "6623029538",
    kbp: "1 500 000 ₽",
    okpo: "4 500 000 ₽",
    okf: "10 000 ₽",
    vst: "5 000 ₽",
    docType: "Открытие",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "31.03.2023",
  },
  {
    id: 52,
    direction: "ССП",
    request: { type: "request", text: "Запросить" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "НИЦ",
    inn: "8685151055",
    kbp: "50 000 ₽",
    okpo: "0 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "11.07.2023",
  },
  {
    id: 57,
    direction: "ЦСО",
    request: { type: "request", text: "Запросить" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ВЕЦ",
    inn: "3444086848",
    kbp: "500 000 ₽",
    okpo: "0 ₽",
    okf: "5 000 ₽",
    vst: "Открытие",
    docType: "Открытие",
    control: { status: "returned", text: "Возврат на обработку повторно" },
    remarks: "Схема с замечаниями",
    remarkDeadline: "1",
    regDate: "07.09.2023",
  },
  {
    id: 18,
    direction: "ИГС",
    request: { type: "request", text: "Запросить" },
    accounts: "270.2025",
    disposal: "-",
    balance: "-",
    organization:
      "КНИТИ У КАН ФЕДОРОВСКИЙ КНИТИ МАРИИ КАЛАСАНОВНЫХ (ИВАНОВ) МЫШИ, РЕЦЕПТОРЫ ИЛИ ТЕХНИЧЕСКИЙ УНИВЕРСИТЕТ ИМ. А.Н. ТУРЛОВА",
    inn: "1654003114",
    kbp: "500 000 ₽",
    okpo: "350 000 ₽",
    okf: "5 000 ₽",
    vst: "5 000 ₽",
    docType: "Облачные",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "01.11.2023",
  },
  {
    id: 29,
    direction: "ЦСО",
    request: { type: "request", text: "Запросить" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "АНО ЦЕНТР НЕМАТЕМАТИЧЕСКИХ КАДРОВ",
    inn: "9725052154",
    kbp: "100 000 ₽",
    okpo: "200 000 ₽",
    okf: "5 000 ₽",
    vst: "5 000 ₽",
    docType: "Облачные, отложенные",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "07.06.2023",
  },
  {
    id: 55,
    direction: "ЦСО",
    request: { type: "request", text: "Запросить" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ГОК ЮГОРИЯ",
    inn: "772702881610",
    kbp: "500 000 ₽",
    okpo: "0 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "04.07.2023",
  },
  {
    id: 69,
    direction: "ИГС",
    request: { type: "checked", text: "✓ 16.12.2023" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ЛОГО",
    inn: "5906189728",
    kbp: "1 000 000 ₽",
    okpo: "3 500 000 ₽",
    okf: "5 000 ₽",
    vst: "Открытие",
    docType: "Открытие",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "09.04.2023",
  },
  {
    id: 68,
    direction: "ЦСО",
    request: { type: "request", text: "Запросить" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ТМХ",
    inn: "7223199790",
    kbp: "500 000 ₽",
    okpo: "200 000 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "in-work", text: "В работе" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "28.12.2023",
  },
  {
    id: 60,
    direction: "ЦСО",
    request: { type: "checked", text: "✓ 11.12.2023" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ИНКА",
    inn: "083301406340",
    kbp: "500 000 ₽",
    okpo: "0 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "with-remarks", text: "С замечаниями" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "20.12.2023",
  },
  {
    id: 50,
    direction: "ЦСО",
    request: { type: "checked", text: "✓ 11.12.2023" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "СБ СМУ-152 ТРАНСНЭКТОРИЯ",
    inn: "7707070954",
    kbp: "100 000 ₽",
    okpo: "200 000 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "with-remarks", text: "С замечаниями" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "08.01.2023",
  },
  {
    id: 58,
    direction: "ЦСО",
    request: { type: "checked", text: "✓ 11.12.2023" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ФИЦЦ",
    inn: "650114718594",
    kbp: "500 000 ₽",
    okpo: "0 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "sent", text: "Направлено на проверку" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "04.07.2023",
  },
  {
    id: 61,
    direction: "ЦСО",
    request: { type: "checked", text: "✓ 11.12.2023" },
    accounts: "-",
    disposal: "-",
    balance: "-",
    organization: "ДИОДИТ",
    inn: "507568495024",
    kbp: "100 000 ₽",
    okpo: "0 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "with-remarks", text: "С замечаниями" },
    remarks: "Схема",
    remarkDeadline: "ВОЗМОЖНО:",
    regDate: "03.08.2023",
  },
  {
    id: 63,
    direction: "ССП",
    request: { type: "checked", text: "✓ 16.12.2023" },
    accounts: "16.12.2023",
    disposal: "-",
    balance: "-",
    organization: "КАЙДЖЕЙ МЕДИА",
    inn: "9707055440",
    kbp: "350 000 ₽",
    okpo: "350 000 ₽",
    okf: "5 000 ₽",
    vst: "Облачные",
    docType: "Облачные",
    control: { status: "in-work", text: "В работе" },
    remarks: "-",
    remarkDeadline: "-",
    regDate: "10.08.2023",
  },
];

let currentPage = 1;
let rowsPerPage = 20;
let currentSort = { column: null, direction: "asc" };
let filteredData = [...tableData];
let directionFilter = "all";
let statusFilter = "all";
let searchFilter = "";
let dateFilter = "";

document.addEventListener("DOMContentLoaded", function () {
  initTable();
  setupEventListeners();
  renderTable();
  updatePagination();
  setupTableResize();
});

function initTable() {
  const tableWrapper = document.getElementById("table-wrapper");
  const table = document.getElementById("crm-table");

  function setTableHeight() {
    const headerHeight = document.querySelector(".main-header").offsetHeight;
    const toolsHeight = document.querySelector(".tools-panel").offsetHeight;
    const footerHeight = document.querySelector(".table-footer").offsetHeight;
    const statsHeight = document.querySelector(".stats-panel").offsetHeight;

    const availableHeight =
      window.innerHeight -
      headerHeight -
      toolsHeight -
      footerHeight -
      statsHeight -
      100;
    tableWrapper.style.height = Math.max(400, availableHeight) + "px";
  }

  setTableHeight();
  window.addEventListener("resize", setTableHeight);
}

function renderTable() {
  const tableBody = document.getElementById("table-body");
  tableBody.innerHTML = "";

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const pageData = filteredData.slice(startIndex, endIndex);

  if (pageData.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
            <td colspan="17" style="text-align: center; padding: 40px; color: #6c757d;">
                <i class="fas fa-search" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                <p style="font-size: 16px; font-weight: 500;">Нет данных по заданным фильтрам</p>
                <p style="font-size: 14px; margin-top: 8px;">Попробуйте изменить параметры фильтрации</p>
            </td>
        `;
    tableBody.appendChild(tr);
    return;
  }

  pageData.forEach((row) => {
    const tr = document.createElement("tr");

    let statusClass = "";
    switch (row.control.status) {
      case "sent":
        statusClass = "status-sent";
        break;
      case "returned":
        statusClass = "status-returned";
        break;
      case "in-work":
        statusClass = "status-in-work";
        break;
      case "with-remarks":
        statusClass = "status-with-remarks";
        break;
    }

    let requestContent =
      row.request.type === "checked"
        ? `<i class="fas fa-check check-icon"></i> ${row.request.text}`
        : row.request.text;

    tr.innerHTML = `
            <td class="number-cell">${row.id}</td>
            <td class="direction-cell">${row.direction}</td>
            <td class="request-cell">${requestContent}</td>
            <td>${row.accounts}</td>
            <td class="${row.disposal === "-" ? "empty-cell" : ""}">${
      row.disposal
    }</td>
            <td class="${row.balance === "-" ? "empty-cell" : ""}">${
      row.balance
    }</td>
            <td class="organization-cell" title="${row.organization}">${
      row.organization
    }</td>
            <td>${row.inn}</td>
            <td class="amount-cell">${row.kbp}</td>
            <td class="amount-cell">${row.okpo}</td>
            <td class="amount-cell">${row.okf}</td>
            <td class="amount-cell">${row.vst}</td>
            <td>${row.docType}</td>
            <td><span class="status-badge ${statusClass}">${
      row.control.text
    }</span></td>
            <td class="remarks-cell" title="${row.remarks}">${row.remarks}</td>
            <td class="${row.remarkDeadline === "-" ? "empty-cell" : ""}">${
      row.remarkDeadline
    }</td>
            <td class="date-cell">${row.regDate}</td>
        `;

    tr.addEventListener("click", function (e) {
      if (e.target.tagName === "TD") {
        this.classList.toggle("selected");
        updateSelectedCount();
      }
    });

    tableBody.appendChild(tr);
  });

  updatePaginationInfo();
  updatePageNumbers();
}

function setupEventListeners() {
  document
    .getElementById("direction-filter")
    .addEventListener("change", function () {
      directionFilter = this.value;
      applyFilters();
    });

  document
    .getElementById("status-filter")
    .addEventListener("change", function () {
      statusFilter = this.value;
      applyFilters();
    });

  document
    .getElementById("date-filter")
    .addEventListener("change", function () {
      dateFilter = this.value;
      applyFilters();
    });

  document
    .getElementById("global-search")
    .addEventListener("input", function () {
      searchFilter = this.value.toLowerCase();
      applyFilters();
    });

  document.querySelectorAll(".sortable").forEach((th) => {
    th.addEventListener("click", function () {
      const column = this.dataset.sort;

      if (currentSort.column === column) {
        currentSort.direction =
          currentSort.direction === "asc" ? "desc" : "asc";
      } else {
        currentSort.column = column;
        currentSort.direction = "asc";
      }

      sortData();
      renderTable();
      updateSortIndicators();
    });
  });

  document.getElementById("first-page").addEventListener("click", function () {
    if (currentPage > 1) {
      currentPage = 1;
      renderTable();
      updatePagination();
    }
  });

  document.getElementById("prev-page").addEventListener("click", function () {
    if (currentPage > 1) {
      currentPage--;
      renderTable();
      updatePagination();
    }
  });

  document.getElementById("next-page").addEventListener("click", function () {
    if (currentPage < Math.ceil(filteredData.length / rowsPerPage)) {
      currentPage++;
      renderTable();
      updatePagination();
    }
  });

  document.getElementById("last-page").addEventListener("click", function () {
    const lastPage = Math.ceil(filteredData.length / rowsPerPage);
    if (currentPage < lastPage) {
      currentPage = lastPage;
      renderTable();
      updatePagination();
    }
  });

  document
    .getElementById("rows-per-page")
    .addEventListener("change", function () {
      rowsPerPage = parseInt(this.value);
      currentPage = 1;
      renderTable();
      updatePagination();
    });

  document
    .getElementById("new-request-btn")
    .addEventListener("click", function () {
      showNotification("Создание новой заявки", "success");
    });

  document
    .getElementById("refresh-data")
    .addEventListener("click", function () {
      this.classList.add("fa-spin");
      setTimeout(() => {
        this.classList.remove("fa-spin");
        showNotification("Данные обновлены", "info");
      }, 500);
    });

  document
    .getElementById("export-excel")
    .addEventListener("click", function () {
      showNotification("Экспорт в Excel запущен", "success");
    });

  document.getElementById("export-pdf").addEventListener("click", function () {
    showNotification("Экспорт в PDF запущен", "success");
  });

  document.getElementById("show-closed").addEventListener("click", function () {
    showNotification("Показаны закрытые заявки", "info");
  });

  document
    .getElementById("save-request")
    .addEventListener("click", function () {
      showNotification("Заявка сохранена", "success");
    });

  document.getElementById("print-table").addEventListener("click", function () {
    window.print();
  });

  document
    .getElementById("notifications-btn")
    .addEventListener("click", function () {
      showNotification("У вас 3 новых уведомления", "info");
    });

  document.querySelector(".logout-btn").addEventListener("click", function () {
    if (confirm("Вы уверены, что хотите выйти из системы?")) {
      showNotification("Выход из системы...", "info");
      setTimeout(() => {
        alert("Выход выполнен успешно");
      }, 1000);
    }
  });

  document.querySelectorAll(".sidebar-nav a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelectorAll(".sidebar-nav li").forEach((li) => {
        li.classList.remove("active");
      });
      this.parentElement.classList.add("active");

      if (this.querySelector("span").textContent !== "Плановая проверка") {
        showNotification(
          `Переход в раздел "${this.querySelector("span").textContent}"`,
          "info"
        );
      }
    });
  });
}

function applyFilters() {
  filteredData = tableData.filter((row) => {
    if (directionFilter !== "all" && row.direction !== directionFilter) {
      return false;
    }

    if (statusFilter !== "all") {
      if (statusFilter === "sent" && row.control.status !== "sent")
        return false;
      if (statusFilter === "returned" && row.control.status !== "returned")
        return false;
      if (statusFilter === "in-work" && row.control.status !== "in-work")
        return false;
      if (
        statusFilter === "with-remarks" &&
        row.control.status !== "with-remarks"
      )
        return false;
    }

    if (dateFilter) {
      const [day, month, year] = row.regDate.split(".");
      const rowDate = new Date(`${year}-${month}-${day}`);
      const filterDate = new Date(dateFilter);

      if (rowDate < filterDate) return false;
    }

    if (searchFilter) {
      const orgMatch = row.organization.toLowerCase().includes(searchFilter);
      const innMatch = row.inn.includes(searchFilter);
      if (!orgMatch && !innMatch) return false;
    }

    return true;
  });

  currentPage = 1;
  renderTable();
  updatePagination();
}

function sortData() {
  if (!currentSort.column) return;

  filteredData.sort((a, b) => {
    let aValue, bValue;

    switch (currentSort.column) {
      case "number":
        aValue = a.id;
        bValue = b.id;
        break;
      case "direction":
        aValue = a.direction;
        bValue = b.direction;
        break;
      case "organization":
        aValue = a.organization;
        bValue = b.organization;
        break;
      case "vst":
        aValue = parseFloat(a.vst.replace(/[^\d]/g, ""));
        bValue = parseFloat(b.vst.replace(/[^\d]/g, ""));
        break;
      case "status":
        aValue = a.control.text;
        bValue = b.control.text;
        break;
      case "date":
        const [dayA, monthA, yearA] = a.regDate.split(".");
        const [dayB, monthB, yearB] = b.regDate.split(".");
        aValue = new Date(`${yearA}-${monthA}-${dayA}`);
        bValue = new Date(`${yearB}-${monthB}-${dayB}`);
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return currentSort.direction === "asc" ? -1 : 1;
    if (aValue > bValue) return currentSort.direction === "asc" ? 1 : -1;
    return 0;
  });
}

function updateSortIndicators() {
  document.querySelectorAll(".sortable").forEach((th) => {
    th.classList.remove("sorted-asc", "sorted-desc");
    let text = th.textContent.replace(/[↑↓]/, "");

    if (th.dataset.sort === currentSort.column) {
      const arrow = currentSort.direction === "asc" ? " ↑" : " ↓";
      th.textContent = text + arrow;
      th.classList.add(
        currentSort.direction === "asc" ? "sorted-asc" : "sorted-desc"
      );
    } else {
      th.textContent = text;
    }
  });
}

function updatePaginationInfo() {
  const total = filteredData.length;
  const start = Math.min((currentPage - 1) * rowsPerPage + 1, total);
  const end = Math.min(currentPage * rowsPerPage, total);

  document.getElementById("pagination-info").textContent =
    total > 0
      ? `Показано ${start}-${end} из ${total} записей`
      : "Нет данных для отображения";
}

function updatePageNumbers() {
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const pageNumbersContainer = document.getElementById("page-numbers");
  pageNumbersContainer.innerHTML = "";

  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(totalPages, startPage + 4);

  if (endPage - startPage < 4) {
    startPage = Math.max(1, endPage - 4);
  }

  for (let i = startPage; i <= endPage; i++) {
    const button = document.createElement("button");
    button.className = "page-number";
    if (i === currentPage) button.classList.add("active");
    button.textContent = i;
    button.addEventListener("click", () => {
      currentPage = i;
      renderTable();
      updatePagination();
    });
    pageNumbersContainer.appendChild(button);
  }
}

function updatePagination() {
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  document.getElementById("first-page").disabled = currentPage === 1;
  document.getElementById("prev-page").disabled = currentPage === 1;
  document.getElementById("next-page").disabled =
    currentPage === totalPages || totalPages === 0;
  document.getElementById("last-page").disabled =
    currentPage === totalPages || totalPages === 0;

  updatePageNumbers();
  updatePaginationInfo();
}

function updateSelectedCount() {
  const selectedCount = document.querySelectorAll(
    ".crm-table tbody tr.selected"
  ).length;
  if (selectedCount > 0) {
    showNotification(`Выбрано ${selectedCount} заявок`, "info");
  }
}

function setupTableResize() {
  const resizeHandle = document.createElement("div");
  resizeHandle.className = "resize-handle";
  resizeHandle.style.cssText = `
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        cursor: col-resize;
        background-color: transparent;
        z-index: 100;
    `;

  const tableWrapper = document.getElementById("table-wrapper");
  tableWrapper.style.position = "relative";
  tableWrapper.appendChild(resizeHandle);

  let isResizing = false;

  resizeHandle.addEventListener("mousedown", function (e) {
    isResizing = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const startX = e.clientX;
    const startWidth = tableWrapper.offsetWidth;

    function onMouseMove(e) {
      if (!isResizing) return;
      const deltaX = e.clientX - startX;
      tableWrapper.style.width = startWidth + deltaX + "px";
    }

    function onMouseUp() {
      isResizing = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    }

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
}

function showNotification(message, type) {
  console.log(`[${type.toUpperCase()}] ${message}`);

  const originalTitle = document.title;
  document.title = `● ${message} - CRM`;
  setTimeout(() => {
    document.title = originalTitle;
  }, 2000);
}
