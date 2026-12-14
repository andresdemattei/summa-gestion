if (document.documentElement.dataset.privado) {
  fetch("/api/state")
    .then((r) => {
      if (!r.ok) throw Error();
      return r.json();
    })
    .then(start)
    .catch(() => {
      document.body.textContent =
        "No se pudo cargar el panel. Recargá para iniciar sesión.";
    });
} else start(null);
function start(remote) {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const escapeHTML = (x) =>
    String(x).replace(/[<>&"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const fmt = (d) =>
    new Intl.DateTimeFormat("sv-SE", {
      timeZone: "America/Argentina/Buenos_Aires",
    }).format(d);
  const today = () => fmt(new Date()),
    time = () =>
      new Date().toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: "America/Argentina/Buenos_Aires",
      });
  const add = (date, n) => {
    let d = new Date(date + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return fmt(d);
  };
  const date = (n) => add(today(), n),
    short = (d) => d.split("-").reverse().join("/"),
    money = (n) => "$ " + Number(n).toLocaleString("es-AR"),
    pretty = (d) =>
      new Date(d + "T12:00:00Z").toLocaleDateString("es-AR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
  const labels = [
      "Resumen",
      "Socios",
      "Asistencias",
      "Clases",
      "Cobros",
      "Configuración",
    ],
    icons = [
      '<svg aria-hidden="true" class="lucide lucide-layout-dashboard"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <rect width="7" height="9" x="3" y="3" rx="1" />   <rect width="7" height="5" x="14" y="3" rx="1" />   <rect width="7" height="9" x="14" y="12" rx="1" />   <rect width="7" height="5" x="3" y="16" rx="1" /> </svg>',
      '<svg aria-hidden="true" class="lucide lucide-users-round"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M18 21a8 8 0 0 0-16 0" />   <circle cx="10" cy="8" r="5" />   <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" /> </svg>',
      '<svg aria-hidden="true" class="lucide lucide-scan-line"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M3 7V5a2 2 0 0 1 2-2h2" />   <path d="M17 3h2a2 2 0 0 1 2 2v2" />   <path d="M21 17v2a2 2 0 0 1-2 2h-2" />   <path d="M7 21H5a2 2 0 0 1-2-2v-2" />   <path d="M7 12h10" /> </svg>',
      '<svg aria-hidden="true" class="lucide lucide-calendar-days"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M8 2v3" />   <path d="M16 2v3" />   <rect x="3" y="3" width="18" height="18" rx="2" />   <path d="M3 9h18" />   <path d="M8 13h.01" />   <path d="M12 13h.01" />   <path d="M16 13h.01" />   <path d="M8 17h.01" />   <path d="M12 17h.01" />   <path d="M16 17h.01" /> </svg>',
      '<svg aria-hidden="true" class="lucide lucide-banknote"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <rect width="20" height="12" x="2" y="6" rx="2" />   <circle cx="12" cy="12" r="2" />   <path d="M6 12h.01M18 12h.01" /> </svg>',
    ];
  const plans = ["Musculación", "Clases", "Pase libre"],
    key = "summa-demo-v1";
  function sample() {
    const names = [
      "Sofía García",
      "Mateo Ruiz",
      "Lucía Torres",
      "Julián Castro",
      "Valentina López",
      "Tomás Gómez",
      "Catalina Silva",
      "Pedro Suárez",
      "Bruno Aguirre",
      "Olivia Paz",
      "Santiago Molina",
      "Malena Cruz",
      "Lola Reyes",
      "Juan Vera",
      "Clara Vázquez",
      "Damián Luna",
      "Valentín Sosa",
      "Mora Flores",
      "Felipe Díaz",
      "Sabrina Pérez",
      "Camila Soto",
      "Joaquín Ríos",
      "Lautaro Méndez",
      "Milagros Cano",
      "Martina Ortiz",
      "Luciano Arce",
      "Agustín Romero",
      "Pilar Molina",
      "Claudio Núñez",
      "Julieta Blanco",
      "Benjamín Gómez",
      "Mara Pastor",
    ];
    const fees = [27000, 25000, 34000];
    const members = names.map((name, i) => ({
      name,
      id: i + 101,
      plan: i % 3,
      end: date(i < 4 ? i - 5 : i - 4),
      phone: "",
      archived: false,
    }));
    let visits = [];
    [15, 22, 13, 19, 26, 17, 12].forEach((count, day) => {
      for (let i = 0; i < count; i++)
        visits.unshift({
          id: 105 + i,
          day: date(day - 6),
          time:
            String(7 + Math.floor(i / 3)).padStart(2, "0") +
            ":" +
            ["00", "15", "45"][i % 3],
        });
    });
    let classes = [
      "Funcional",
      "Fuerza",
      "Movilidad",
      "Funcional",
      "Entrenamiento en circuito",
      "Movilidad",
    ].map((name, i) => ({
      name,
      id: i + 1,
      day: date(Math.floor(i / 3)),
      time: ["09:00", "17:30", "19:00"][i % 3],
      coach: ["Valen", "Nico", "Juli"][i % 3],
      cap: 16,
      ids: Array.from({ length: [10, 14, 7, 5, 8, 9][i] }, (_, j) => 105 + j),
    }));
    const payments = members
      .filter((m) => m.end >= today())
      .map((m) => ({
        id: m.id,
        day: add(m.end, -29),
        amount: fees[m.plan],
        method: m.id % 2 ? "Transferencia" : "Efectivo",
        end: m.end,
      }))
      .reverse();
    return { members, fees, visits, classes, payments };
  }
  let db = remote
    ? JSON.parse(remote.datos)
    : JSON.parse(localStorage.getItem(key) || "null") || sample();
  const viewer = remote?.account === "consulta";
  function save(after) {
    if (!remote) {
      localStorage.setItem(key, JSON.stringify(db));
      after();
      return;
    }
    document.body.inert = true;
    if (dialog.open) dialog.inert = true;
    fetch("/api/state", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ revision: remote.revision, db }),
    })
      .then(async (response) => {
        if (!response.ok)
          throw new Error(
            response.status === 409
              ? "Alguien actualizó los datos. Recargá y volvé a aplicar tu cambio."
              : "No se pudo guardar. Comprobá tu sesión y los datos ingresados.",
          );
        remote.revision = (await response.json()).revision;
        document.body.inert = false;
        dialog.inert = false;
        after();
      })
      .catch((err) => {
        alert(err.message);
        location.reload();
      });
  }
  if (!remote) localStorage.setItem(key, JSON.stringify(db));
  else {
    $(".demo").outerHTML =
      '<form action="/logout" method="post"><button class="demo">Salir</button></form>';
    $(".avatar").textContent = viewer ? "CO" : "AD";
    window.addEventListener("pageshow", (e) => {
      if (e.persisted) location.reload();
    });
  }
  let page = 0,
    period = 7,
    tab = "",
    selected = today(),
    timer;
  const get = (id) => db.members.find((x) => x.id === Number(id)),
    members = () => db.members.filter((m) => !m.archived),
    active = (m) => !m.archived && m.end >= today(),
    paidThisMonth = () =>
      db.payments.filter((p) => p.day.startsWith(today().slice(0, 7))),
    sum = (ps) => ps.reduce((n, p) => n + p.amount, 0);
  const status = (m) =>
    m.archived
      ? "Archivado"
      : !active(m)
        ? "Vencido"
        : m.end <= date(5)
          ? "Por vencer"
          : "Al día";
  const tag = (m) =>
    `<span class="tag ${m.archived ? "off" : !active(m) ? "late" : m.end <= date(5) ? "soon" : ""}">${status(m)}</span>`;
  const person = (m, action = "profile") =>
    `<button class="person row" data-action="${action}" data-id="${m.id}"><span class="initials">${escapeHTML(
      m.name
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join(""),
    )}</span><span>${escapeHTML(m.name)}<small>#${m.id}</small></span></button>`;
  const action = (name, title, id = "", cls = "btn") =>
    `<button class="${cls}" data-action="${name}" data-id="${id}">${title}</button>`;
  const empty = (message) => `<p class="empty">${message}</p>`;
  const table = (cols, rows) =>
    rows.length
      ? `<div class="scroll"><table><thead><tr>${cols.map((c) => "<th>" + c + "</th>").join("")}</tr></thead><tbody>${rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("")}</tbody></table></div>`
      : empty("No hay registros para mostrar.");
  const dialog = $("dialog");
  function modal(title, body, onSubmit) {
    $("#content").innerHTML = `<h2>${escapeHTML(title)}</h2>${body}`;
    if (onSubmit)
      $("dialog form").onsubmit = (e) => {
        e.preventDefault();
        onSubmit(Object.fromEntries(new FormData(e.target)));
      };
    if (remote) all("[data-demo]").forEach((e) => (e.hidden = true));
    if (!dialog.open) dialog.showModal();
  }
  function toast(msg) {
    clearTimeout(timer);
    $(".toast").hidden = false;
    $(".toast").textContent = msg;
    timer = setTimeout(() => ($(".toast").hidden = true), 3400);
  }
  function done(msg) {
    save(() => {
      dialog.close();
      render();
      toast(msg);
    });
  }
  const head = (title, sub, buttons = "") =>
    `<div class="heading row between"><div><h1>${title}</h1><p>${sub}</p></div><div class="row">${buttons}</div></div>`;
  const findText = (m, v) =>
    [m.name, m.id, m.phone]
      .join(" ")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .includes(
        v
          .trim()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase(),
      );
  function people(list) {
    return table(
      ["Socio", "Plan", "Vencimiento", "Estado", ""],
      list.map((m) => [
        person(m),
        plans[m.plan],
        short(m.end),
        tag(m),
        action("profile", "Ver ficha", m.id, "link"),
      ]),
    );
  }
  const classes = (d) =>
    db.classes
      .filter((c) => c.day === d)
      .sort((a, b) => a.time.localeCompare(b.time));
  function sessions(day) {
    return (
      classes(day)
        .map(
          (c) =>
            `<button data-action="roster" data-id="${c.id}" class="session"><time>${c.time}</time><span class="fill"><strong>${escapeHTML(c.name)}</strong><span class="fine">${escapeHTML(c.coach)}</span></span><span class="occupy">${c.ids.length} / ${c.cap}<span class="progress"><i style="width:${(100 * c.ids.length) / c.cap}%"></i></span></span><svg aria-hidden="true" class="lucide lucide-chevron-right"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="m9 18 6-6-6-6" /> </svg></button>`,
        )
        .join("") || empty("Sin clases programadas para esta fecha.")
    );
  }
  function chart() {
    let days = Array.from({ length: period }, (_, i) => date(i + 1 - period)),
      counts = days.map((day) => db.visits.filter((v) => v.day === day).length);
    return days
      .map(
        (d, i) =>
          `<div class="bar"><strong>${counts[i]}</strong><div style="height:${Math.max(1, (counts[i] * 145) / Math.max(1, ...counts))}px"></div><span>${period === 7 ? pretty(d).slice(0, 3) : d.slice(-2)}</span></div>`,
      )
      .join("");
  }
  function dashboard() {
    let valid = members().filter(active),
      due = members().filter((m) => !active(m)),
      soon = valid
        .filter((m) => m.end <= date(5))
        .sort((a, b) => a.end.localeCompare(b.end)),
      month = paidThisMonth();
    let metrics = [
      [
        '<svg aria-hidden="true" class="lucide lucide-users-round"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M18 21a8 8 0 0 0-16 0" />   <circle cx="10" cy="8" r="5" />   <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" /> </svg>',
        "Socios activos",
        valid.length,
        "De " + members().length + " socios",
        "valid",
      ],
      [
        '<svg aria-hidden="true" class="lucide lucide-scan-line"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M3 7V5a2 2 0 0 1 2-2h2" />   <path d="M17 3h2a2 2 0 0 1 2 2v2" />   <path d="M21 17v2a2 2 0 0 1-2 2h-2" />   <path d="M7 21H5a2 2 0 0 1-2-2v-2" />   <path d="M7 12h10" /> </svg>',
        "Ingresos hoy",
        db.visits.filter((v) => v.day === today()).length,
        "Asistencias registradas",
        "visits",
      ],
      [
        '<svg aria-hidden="true" class="lucide lucide-circle-dollar-sign"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <circle cx="12" cy="12" r="10" />   <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />   <path d="M12 18V6" /> </svg>',
        "Cobros del mes",
        money(sum(month)),
        month.length + " pagos registrados",
        "month",
      ],
      [
        '<svg aria-hidden="true" class="lucide lucide-clock-3"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <circle cx="12" cy="12" r="10" />   <path d="M12 6v6h4" /> </svg>',
        "Por vencer",
        soon.length,
        "En los próximos 5 días",
        "soon",
      ],
    ];
    $("main").innerHTML =
      head(
        "Panel general",
        pretty(today()).replace(/^./, (a) => a.toUpperCase()) + " · Junín",
        action(
          "check",
          '<svg aria-hidden="true" class="lucide lucide-scan-line"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M3 7V5a2 2 0 0 1 2-2h2" />   <path d="M17 3h2a2 2 0 0 1 2 2v2" />   <path d="M21 17v2a2 2 0 0 1-2 2h-2" />   <path d="M7 21H5a2 2 0 0 1-2-2v-2" />   <path d="M7 12h10" /> </svg> Registrar ingreso',
          "",
          "btn alt",
        ) +
          action(
            "new",
            '<svg aria-hidden="true" class="lucide lucide-plus"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M5 12h14" />   <path d="M12 5v14" /> </svg> Nuevo socio',
          ),
      ) +
      `<div class="metrics">${metrics.map(([ico, title, n, sub, a]) => action(a, `<span class="row"><span class="ico">${ico}</span>${title}</span><b>${n}</b><span class="fine">${sub}</span>`, "", "metric")).join("")}</div>
 <div class="two"><section class="panel"><div class="row between"><h2>Asistencias</h2><select aria-label="Período" class="tiny"><option value="7">Últimos 7 días</option><option value="14">Últimos 14 días</option></select></div><div class="chart">${chart()}</div></section>
 <section class="panel"><div class="row between"><h2>Clases de hoy</h2>${action("classes", "Ver agenda", "", "link")}</div>${sessions(today())}</section></div>
 <section class="panel"><div class="row between"><h2>Próximos vencimientos</h2>${action("soon", "Ver todos", "", "link")}</div>${people(soon.slice(0, 5))}</section>`;
    $("select").value = period;
    $("select").onchange = (e) => {
      period = Number(e.target.value);
      $(".chart").innerHTML = chart();
    };
  }
  function directory() {
    $("main").innerHTML =
      head(
        "Socios",
        members().length + " socios sin archivar",
        action(
          "export",
          '<svg aria-hidden="true" class="lucide lucide-download"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M12 15V3" />   <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />   <path d="m7 10 5 5 5-5" /> </svg> CSV',
          "members",
          "btn alt",
        ) +
          action(
            "new",
            '<svg aria-hidden="true" class="lucide lucide-plus"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M5 12h14" />   <path d="M12 5v14" /> </svg> Nuevo socio',
          ),
      ) +
      `<section class="panel"><div class="filter"><input type="search" placeholder="Buscar por nombre, número o teléfono" aria-label="Buscar socio"><select aria-label="Estado"><option value="">Todos los socios</option><option>Activos</option><option>Por vencer</option><option>Vencido</option><option>Archivado</option></select></div><div id="people"></div></section>`;
    const filter = $("main select");
    filter.value = tab;
    function show() {
      tab = filter.value;
      $("#people").innerHTML = people(
        db.members.filter(
          (m) =>
            (tab === "Activos"
              ? active(m)
              : tab
                ? status(m) === tab
                : !m.archived) && findText(m, $("main input").value),
        ),
      );
    }
    $("main input").oninput = filter.onchange = show;
    show();
  }
  function profile(id) {
    const m = get(id),
      last = db.visits.filter((v) => v.id === id)[0],
      past = db.payments.filter((p) => p.id === id);
    modal(
      m.name,
      `<div class="stack"><div class="row between">Socio #${id} ${tag(m)}</div><p>${plans[m.plan]} · Vence el ${short(m.end)}<br>${escapeHTML(m.phone || "Sin teléfono")}<br>Último ingreso: ${last ? short(last.day) + " · " + last.time : "sin registros"}</p>${m.archived ? "" : action("pay", "Registrar cobro y renovar", id) + action("enter", "Registrar ingreso", id, "btn alt")}<div class="plate">${action("edit", "Editar ficha", id, "btn alt") + action("archive", m.archived ? "Restaurar" : "Archivar", id, "btn alt")}</div><h3>Historial de pagos</h3>${table(
        ["Fecha", "Importe", "Medio"],
        past.map((p) => [short(p.day), money(p.amount), p.method]),
      )}</div>`,
    );
  }
  const options = (arr, sel) =>
    arr
      .map(
        (t, i) =>
          `<option value="${i}" ${sel === i ? "selected" : ""}>${t}</option>`,
      )
      .join("");
  function edit(id) {
    const m = get(id);
    modal(
      m ? "Editar ficha" : "Nuevo socio",
      `<form><p class="warning" data-demo>Demo local. Usá únicamente datos ficticios.</p><label>Nombre y apellido<input name="name" maxlength="55" required pattern=".*\\S.*" value="${escapeHTML(m?.name || "")}"></label><label>Teléfono opcional<input type="tel" maxlength="22" name="phone" value="${escapeHTML(m?.phone || "")}"></label><label>Plan<select name="plan">${options(plans, m?.plan)}</select></label><label>Cuota vigente hasta<input required type="date" name="end" value="${m?.end || date(-1)}"></label>${m ? "" : '<p class="fine">Dejá la fecha de ayer para registrar el primer pago desde la ficha.</p>'}<button class="btn">Guardar socio</button></form>`,
      (v) => {
        const item = m || {
          id: Math.max(...db.members.map((x) => x.id), 100) + 1,
          archived: false,
        };
        Object.assign(item, { ...v, name: v.name.trim(), plan: +v.plan });
        if (!m) db.members.push(item);
        save(() => {
          render();
          profile(item.id);
        });
      },
    );
  }
  function search(mode) {
    const title =
      mode === "pay"
        ? "Seleccionar socio para cobrar"
        : mode === "enter"
          ? "Registrar ingreso"
          : "Buscar socio";
    modal(
      title,
      '<div class="stack"><input type="search" placeholder="Nombre, número o teléfono" aria-label="Buscar socio" autofocus><div class="results"></div></div>',
    );
    const box = $("dialog input");
    function show() {
      const list = members().filter((m) => findText(m, box.value));
      $(".results").innerHTML =
        list.map((m) => person(m, mode)).join("") ||
        empty("No se encontraron socios.");
    }
    box.oninput = show;
    show();
    box.focus();
  }
  function enter(id) {
    const m = get(id);
    if (!active(m)) {
      modal(
        "Cuota sin vigencia",
        '<div class="stack"><p>Para registrar el ingreso de ' +
          escapeHTML(m.name) +
          " primero renová su cuota.</p>" +
          action("pay", "Registrar cobro", id) +
          "</div>",
      );
      return;
    }
    if (db.visits.some((v) => v.id === id && v.day === today())) {
      dialog.close();
      toast("Ya se registró un ingreso hoy");
      return;
    }
    db.visits.unshift({ id, day: today(), time: time() });
    done("Ingreso registrado · " + m.name);
  }
  function attendance() {
    $("main").innerHTML =
      head(
        "Asistencias",
        "Un ingreso diario por socio",
        action(
          "export",
          '<svg aria-hidden="true" class="lucide lucide-download"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M12 15V3" />   <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />   <path d="m7 10 5 5 5-5" /> </svg> CSV',
          "visits",
          "btn alt",
        ) +
          action(
            "check",
            '<svg aria-hidden="true" class="lucide lucide-scan-line"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M3 7V5a2 2 0 0 1 2-2h2" />   <path d="M17 3h2a2 2 0 0 1 2 2v2" />   <path d="M21 17v2a2 2 0 0 1-2 2h-2" />   <path d="M7 21H5a2 2 0 0 1-2-2v-2" />   <path d="M7 12h10" /> </svg> Registrar ingreso',
          ),
      ) +
      `<section class="panel"><div class="filter"><input type="date" aria-label="Día" value="${selected}" max="${today()}"><input type="search" aria-label="Buscar socio" placeholder="Buscar socio"></div><div id="log"></div></section>`;
    function show() {
      selected = $("main input").value || today();
      let list = db.visits.filter(
        (v) =>
          v.day === selected &&
          findText(get(v.id), $("main input[type=search]").value),
      );
      $("#log").innerHTML = table(
        ["Hora", "Socio", "Plan actual", ""],
        list.map((v) => [
          v.time,
          person(get(v.id)),
          plans[get(v.id).plan],
          action("undo", "Anular", db.visits.indexOf(v), "link"),
        ]),
      );
    }
    all("main input").forEach((i) => (i.oninput = show));
    show();
  }
  function payments() {
    $("main").innerHTML =
      head(
        "Cobros",
        "Registro manual de cuotas · ARS",
        action(
          "export",
          '<svg aria-hidden="true" class="lucide lucide-download"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M12 15V3" />   <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />   <path d="m7 10 5 5 5-5" /> </svg> CSV',
          "payments",
          "btn alt",
        ) +
          action(
            "cash",
            '<svg aria-hidden="true" class="lucide lucide-plus"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M5 12h14" />   <path d="M12 5v14" /> </svg> Registrar cobro',
          ),
      ) +
      `<section class="panel"><div class="filter"><input type="month" aria-label="Mes" value="${selected.slice(0, 7)}"><input type="search" placeholder="Buscar socio" aria-label="Buscar socio"></div><div id="log"></div></section>`;
    function show() {
      selected = ($("main input").value || today().slice(0, 7)) + "-01";
      let list = db.payments.filter(
        (p) =>
          p.day.startsWith(selected.slice(0, 7)) &&
          findText(get(p.id), $("main input[type=search]").value),
      );
      $("#log").innerHTML =
        `<h2 class="section-title">${money(sum(list))} · ${list.length} cobros</h2>` +
        table(
          ["Fecha", "Socio", "Medio", "Importe", "Vigente hasta"],
          list.map((p) => [
            short(p.day),
            person(get(p.id)),
            p.method,
            money(p.amount),
            short(p.end),
          ]),
        );
    }
    all("main input").forEach((i) => (i.oninput = show));
    show();
  }
  function pay(id) {
    const m = get(id),
      end = active(m) ? add(m.end, 30) : date(29);
    modal(
      "Registrar cobro",
      `<form><strong>${escapeHTML(m.name)} · ${plans[m.plan]}</strong><label>Importe en pesos<input type="number" name="amount" min="1" max="99999999" required value="${db.fees[m.plan]}"></label><label>Medio de pago<select name="method"><option>Efectivo</option><option>Transferencia</option><option>Tarjeta</option></select></label><label>Nuevo vencimiento<input type="date" min="${active(m) ? add(m.end, 1) : today()}" name="end" value="${end}" required></label><p class="fine">Se suman 30 días por defecto. El registro no mueve dinero.</p><button class="btn">Confirmar cobro</button></form>`,
      (v) => {
        m.end = v.end;
        db.payments.unshift({ ...v, id, amount: +v.amount, day: today() });
        done("Cobro registrado y cuota renovada");
      },
    );
  }
  function agenda() {
    $("main").innerHTML =
      head(
        "Clases",
        "Salón de clases · Reservas por fecha",
        action(
          "schedule",
          '<svg aria-hidden="true" class="lucide lucide-plus"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M5 12h14" />   <path d="M12 5v14" /> </svg> Nueva clase',
        ),
      ) +
      `<section class="panel"><div class="filter">${action("prev", '<svg aria-hidden="true" class="lucide lucide-chevron-left"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="m15 18-6-6 6-6" /> </svg> Anterior', "", "btn alt")}<input type="date" aria-label="Fecha de clases" value="${selected}">${action("next", 'Siguiente <svg aria-hidden="true" class="lucide lucide-chevron-right"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="m9 18 6-6-6-6" /> </svg>', "", "btn alt") + action("classes", "Hoy", "", "btn alt")}</div><h2 class="section-title">${pretty(selected)}</h2>${sessions(selected)}</section>`;
    $("main input").onchange = (e) => {
      if (e.target.value) {
        selected = e.target.value;
        agenda();
      }
    };
  }
  function schedule() {
    modal(
      "Nueva clase",
      `<form><label>Actividad<input name="name" maxlength="40" required pattern=".*\\S.*"></label><label>Responsable<input name="coach" maxlength="40" pattern=".*\\S.*" required></label><label>Fecha<input type="date" name="day" min="${today()}" required value="${selected < today() ? today() : selected}"></label><div class="row"><label>Hora<input type="time" name="time" value="18:00" required></label><label>Cupos<input name="cap" type="number" min="1" max="200" value="15" required></label></div><p class="danger"></p><button class="btn">Guardar clase</button></form>`,
      (v) => {
        if (classes(v.day).some((c) => c.time === v.time)) {
          $("dialog .danger").textContent = "Ya hay una clase en ese horario.";
          return;
        }
        db.classes.push({ ...v, id: Date.now(), ids: [], cap: +v.cap });
        selected = v.day;
        done("Clase guardada");
      },
    );
  }
  function roster(id) {
    const c = db.classes.find((c) => c.id === id);
    const eligible = members().filter(
      (m) => m.end >= c.day && !c.ids.includes(m.id),
    );
    modal(
      c.name,
      `<div class="stack"><p>${short(c.day)} · ${c.time} · ${escapeHTML(c.coach)}</p><h3>${c.ids.length} de ${c.cap} lugares reservados</h3>${c.day < today() ? "" : c.cap <= c.ids.length ? '<p class="warning">Clase completa</p>' : eligible.length ? `<form><label>Socios con cuota vigente para la fecha<select name="member">${eligible.map((m) => `<option value="${m.id}">${escapeHTML(m.name)} · #${m.id}</option>`).join("")}</select></label><button class="btn">Reservar lugar</button></form>` : "<p>Sin socios disponibles con cuota vigente.</p>"}<div class="results">${c.ids.map((i) => `<div class="session"><div class="fill">${escapeHTML(get(i).name)}</div>${c.day < today() ? "" : `<button class="link" data-cancel="${i}">Quitar</button>`}</div>`).join("")}</div>${action("removeClass", "Eliminar clase", id, "danger")}</div>`,
    );
    if ($("dialog form"))
      $("dialog form").onsubmit = (e) => {
        e.preventDefault();
        const mid = +$("dialog select").value;
        if (!c.ids.includes(mid) && c.ids.length < c.cap) c.ids.push(mid);
        save(() => {
          render();
          roster(id);
        });
      };
    all("[data-cancel]").forEach(
      (b) =>
        (b.onclick = () => {
          c.ids = c.ids.filter((i) => i !== +b.dataset.cancel);
          save(() => {
            render();
            roster(id);
          });
        }),
    );
  }
  function settings() {
    $("main").innerHTML =
      head("Configuración", "Summa Centro de Entrenamiento") +
      `<section class="panel settings"><img src="assets/sum00.jpg" alt="Experiencia Summa, foto del gimnasio"><div class="stack"><h2>Summa Junín</h2><p>Necochea 481 · Sala de musculación y salón de clases</p><a class="link" href="https://www.instagram.com/summa_entrenamiento/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r=".4"/></svg> @summa_entrenamiento</a><p class="warning" data-demo>Demo de uso individual. Los socios, las tarifas, los cobros y los horarios son ficticios. Los cambios se guardan solo en este navegador. No cargues datos personales reales.</p><h3>Tarifas sugeridas en pesos</h3><form class="fees">${plans.map((name, i) => `<label>${name}<input type="number" min="1" max="99999999" required value="${db.fees[i]}"></label>`).join("")}<button class="btn">Guardar tarifas</button></form>${action("reset", '<svg aria-hidden="true" class="lucide lucide-rotate-ccw"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />   <path d="M3 3v5h5" /> </svg> Restablecer demo', "", "btn alt")}</div></section>`;
    $(".fees").onsubmit = (e) => {
      e.preventDefault();
      db.fees = all(".fees input").map((i) => +i.value);
      done("Tarifas actualizadas");
    };
  }
  function download(type) {
    const rows =
      type === "members"
        ? [
            ["Socio", "Nombre", "Teléfono", "Plan", "Vence", "Estado"],
            ...db.members.map((m) => [
              m.id,
              m.name,
              m.phone,
              plans[m.plan],
              m.end,
              status(m),
            ]),
          ]
        : type === "payments"
          ? [
              ["Día", "Socio", "Nombre", "Importe", "Medio", "Vencimiento"],
              ...db.payments.map((p) => [
                p.day,
                p.id,
                get(p.id).name,
                p.amount,
                p.method,
                p.end,
              ]),
            ]
          : [
              ["Día", "Hora", "Socio", "Nombre"],
              ...db.visits.map((v) => [v.day, v.time, v.id, get(v.id).name]),
            ];
    const csv = rows
      .map((r) =>
        r
          .map(
            (v) =>
              '"' +
              String(v)
                .replace(/^[\s]*[=+@-]/, "'$&")
                .replaceAll('"', '""') +
              '"',
          )
          .join(";"),
      )
      .join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
    );
    a.download = "summa-" + type + "-" + today() + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function render() {
    $("nav").innerHTML = icons
      .map(
        (ico, i) =>
          `<button data-go="${i}" class="row ${page === i ? "active" : ""}">${ico} ${labels[i]}</button>`,
      )
      .join("");
    $(".base button").classList.toggle("active", page === 5);
    $(".bell i").hidden = !members().some((m) => !active(m));
    [dashboard, directory, attendance, agenda, payments, settings][page]();
    $("main").insertAdjacentHTML(
      "beforeend",
      '<p class="hint fine">Datos ficticios · Cambios guardados solo en este navegador</p>',
    );
    if (remote) {
      $(".hint").textContent = viewer
        ? "Acceso de solo lectura · Recargá para actualizar"
        : "Administración · Guardado en SQLite · Recargá para actualizar";
      all('[data-demo],[data-action="reset"]').forEach(
        (e) => (e.hidden = true),
      );
      if (viewer)
        all(
          'main [data-action="new"],main [data-action="check"],main [data-action="cash"],main [data-action="schedule"],main [data-action="undo"],main .fees button',
        ).forEach((e) => (e.hidden = true));
    }
  }
  function go(n, filter = "") {
    page = n;
    tab = filter;
    selected = today();
    document.body.classList.remove("open");
    dialog.close();
    render();
    window.scrollTo(0, 0);
  }
  const actions = {
    find: () => search("profile"),
    check: () => search("enter"),
    cash: () => search("pay"),
    valid: () => go(1, "Activos"),
    due: () => go(1, "Vencido"),
    soon: () => go(1, "Por vencer"),
    month: () => go(4),
    visits: () => go(2),
    classes: () => go(3),
    prev: () => {
      selected = add(selected, -1);
      agenda();
    },
    next: () => {
      selected = add(selected, 1);
      agenda();
    },
    new: () => edit(0),
    edit,
    profile,
    enter,
    pay,
    schedule,
    roster,
    archive: (id) => {
      const m = get(id);
      if (
        m.archived ||
        confirm("¿Archivar al socio y quitar sus reservas desde hoy?")
      ) {
        m.archived = !m.archived;
        if (m.archived)
          db.classes
            .filter((c) => c.day >= today())
            .forEach((c) => (c.ids = c.ids.filter((i) => i !== id)));
        done(m.archived ? "Socio archivado" : "Socio restaurado");
      }
    },
    undo: (id) => {
      if (confirm("¿Anular este ingreso?")) {
        db.visits.splice(id, 1);
        done("Ingreso anulado");
      }
    },
    removeClass: (id) => {
      if (confirm("¿Eliminar la clase y sus reservas?")) {
        db.classes = db.classes.filter((c) => c.id !== id);
        done("Clase eliminada");
      }
    },
    reset: () => {
      if (remote) return;
      if (
        confirm(
          "Se perderán los cambios locales. ¿Restablecer los datos de ejemplo?",
        )
      ) {
        db = sample();
        save(() => {
          go(0);
          toast("Demo restablecida");
        });
      }
    },
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (
      viewer &&
      (b.dataset.cancel ||
        [
          "pay",
          "archive",
          "new",
          "edit",
          "enter",
          "check",
          "cash",
          "removeClass",
          "schedule",
          "undo",
          "reset",
        ].includes(b.dataset.action))
    ) {
      alert("Acceso de solo lectura");
      return;
    }
    if (b.dataset.go !== undefined) go(+b.dataset.go);
    if (b.dataset.action === "export") download(b.dataset.id);
    else if (b.dataset.action) actions[b.dataset.action](+b.dataset.id);
  });
  $(".mobile").onclick = () => document.body.classList.add("open");
  $(".shade").onclick = $(".hideMenu").onclick = () =>
    document.body.classList.remove("open");
  $("dialog .close").onclick = () => dialog.close();
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      actions.find();
    }
    if (e.key === "Escape") document.body.classList.remove("open");
  });
  if (!remote)
    window.addEventListener("storage", (e) => {
      if (e.key === key && e.newValue) {
        db = JSON.parse(e.newValue);
        dialog.close();
        render();
        toast("Datos actualizados en otra pestaña");
      }
    });
  render();

  if (viewer) {
    document.addEventListener(
      "submit",
      (e) => {
        if (!e.target.matches('[action="/logout"]')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          alert("Acceso de solo lectura");
        }
      },
      true,
    );
  }
}
