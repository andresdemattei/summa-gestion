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
      "Planes",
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
  const defaults = ["Musculación", "Clases", "Pase libre"],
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
    }));
    let visits = [];
    [15, 22, 13, 19, 26, 17, 12].forEach((count, day) => {
      for (let i = 0; i < count; i++)
        visits.unshift({
          id: 105 + i,
          day: date(day - 6),
          plan: defaults[(i + 4) % 3],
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
    return { members, fees, visits, classes, payments, planNames: [...defaults], removedMembers: [] };
  }
  function migrate(state) {
    state.planNames ||= [...defaults];
    state.removedMembers ||= [];
    for (const m of state.members.filter((m) => m.archived)) {
      if (!state.removedMembers.some((r) => r.id === m.id))
        state.removedMembers.push({ id: m.id, name: m.name });
    }
    state.members = state.members.filter((m) => !m.archived);
    const removedIds = new Set(state.removedMembers.map((m) => m.id));
    for (const c of state.classes) {
      if (c.day >= today()) c.ids = c.ids.filter((id) => !removedIds.has(id));
    }
    return state;
  }
  let db = migrate(remote
    ? JSON.parse(remote.datos)
    : JSON.parse(localStorage.getItem(key) || "null") || sample());
  const planName = (index) => db.planNames[index] ?? "Sin plan";
  const planLabel = (index) => escapeHTML(planName(index));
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
    attendanceMode = "day",
    attendanceQuery = "",
    attendancePage = 0,
    directoryPlan = null,
    timer;
  const get = (id) => db.members.find((x) => x.id === Number(id)),
    former = (id) => db.removedMembers.find((m) => m.id === Number(id)),
    historical = (id) => get(id) || former(id) || { id, name: "Socio no disponible" },
    members = () => db.members,
    active = (m) => !!m && m.end >= today(),
    paidThisMonth = () =>
      db.payments.filter((p) => p.day.startsWith(today().slice(0, 7))),
    sum = (ps) => ps.reduce((n, p) => n + p.amount, 0);
  const status = (m) => !active(m) ? "Vencido" : m.end <= date(5) ? "Por vencer" : "Al día";
  const tag = (m) =>
    `<span class="tag ${!active(m) ? "late" : m.end <= date(5) ? "soon" : ""}">${status(m)}</span>`;
  const historicalPerson = (id) => get(id) ? person(get(id)) :
    `<span>${escapeHTML(historical(id).name)} <small class="fine">#${id} · Baja</small></span>`;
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
        planLabel(m.plan),
        short(m.end),
        tag(m),
        action("profile", "Ver ficha", m.id, "link"),
      ]),
    );
  }
  function chart() {
    let days = Array.from({ length: period }, (_, i) => date(i + 1 - period)),
      counts = days.map((day) => db.visits.filter((v) => v.day === day).length);
    return days
      .map(
        (d, i) =>
          `<button type="button" class="bar" data-visit-day="${d}" aria-label="${pretty(d)}: ${counts[i]} ingresos. Ver detalle"><strong>${counts[i]}</strong><span class="bar-fill" style="height:${Math.max(1, (counts[i] * 145) / Math.max(1, ...counts))}px"></span><span>${period === 7 ? pretty(d).slice(0, 3) : d.slice(-2)}</span></button>`,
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
 <div class="two"><section class="panel"><div class="row between"><h2>Asistencias</h2><div class="row visit-overview">${action("history", "Ver historial", "", "link")}<select aria-label="Período" class="tiny"><option value="7">Últimos 7 días</option><option value="14">Últimos 14 días</option></select></div></div><div class="chart">${chart()}</div></section>
 <section class="panel"><div class="row between"><h2>Planes</h2>${action("plans", "Ver planes", "", "link")}</div>${planSummary()}</section></div>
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
        members().length + (members().length === 1 ? " socio en el padrón" : " socios en el padrón"),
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
      `<section class="panel"><div class="filter"><input type="search" placeholder="Buscar por nombre, número o teléfono" aria-label="Buscar socio"><select aria-label="Estado"><option value="">Todos los socios</option><option>Activos</option><option>Por vencer</option><option>Vencido</option></select><select aria-label="Filtrar por plan"><option value="">Todos los planes</option>${options(db.planNames)}</select></div><div id="people"></div></section>`;
    const filter = $('main select[aria-label="Estado"]'),
      byPlan = $('main select[aria-label="Filtrar por plan"]');
    filter.value = tab;
    byPlan.value = typeof directoryPlan === "number" ? String(directoryPlan) : "";
    function show() {
      tab = filter.value;
      directoryPlan = byPlan.value === "" ? null : Number(byPlan.value);
      $("#people").innerHTML = people(members().filter((m) =>
        (tab === "Activos" ? active(m) : !tab || status(m) === tab) &&
        (directoryPlan === null || m.plan === directoryPlan) &&
        findText(m, $("main input").value)));
    }
    $("main input").oninput = filter.onchange = byPlan.onchange = show;
    show();
  }
  function profile(id) {
    const m = get(id),
      last = db.visits.filter((v) => v.id === id)[0],
      past = db.payments.filter((p) => p.id === id);
    if (!m) return;
    modal(
      m.name,
      `<div class="stack"><div class="row between">Socio #${id} ${tag(m)}</div><p>${planLabel(m.plan)} · Vence el ${short(m.end)}<br>${escapeHTML(m.phone || "Sin teléfono")}<br>Último ingreso: ${last ? short(last.day) + " · " + last.time : "sin registros"}</p>${viewer ? "" : action("pay", "Registrar cobro y renovar", id) + action("enter", "Registrar ingreso", id, "btn alt") + `<div class="plate">${action("edit", "Editar ficha", id, "btn alt") + action("removeMember", "Quitar socio", id, "btn alt remove-member")}</div>`}<h3>Historial de pagos</h3>${table(
        ["Fecha", "Importe", "Medio"],
        past.map((p) => [short(p.day), money(p.amount), p.method]),
      )}</div>`,
    );
  }
  const options = (arr, sel) =>
    arr
      .map(
        (t, i) =>
          `<option value="${i}" ${sel === i ? "selected" : ""}>${escapeHTML(t)}</option>`,
      )
      .join("");
  function edit(id) {
    const m = get(id);
    modal(
      m ? "Editar ficha" : "Nuevo socio",
      `<form><p class="warning" data-demo>Demo local. Usá únicamente datos ficticios.</p><label>Nombre y apellido<input name="name" maxlength="55" required pattern=".*\\S.*" value="${escapeHTML(m?.name || "")}"></label><label>Teléfono opcional<input type="tel" maxlength="22" name="phone" value="${escapeHTML(m?.phone || "")}"></label><label>Plan<select name="plan">${options(db.planNames, m?.plan)}</select></label><label>Cuota vigente hasta<input required type="date" name="end" value="${m?.end || date(-1)}"></label>${m ? "" : '<p class="fine">Dejá la fecha de ayer para registrar el primer pago desde la ficha.</p>'}<button class="btn">Guardar socio</button></form>`,
      (v) => {
        const item = m || {
          id: Math.max(100, ...db.members.map((x) => x.id), ...db.removedMembers.map((x) => x.id)) + 1,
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
    if (!m) return;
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
    db.visits.unshift({ id, day: today(), time: time(), plan: planName(m.plan) });
    done("Ingreso registrado · " + m.name);
  }
  function attendance() {
    $("main").innerHTML =
      head("Asistencias", "Consultá los ingresos por fecha o buscá en todo el historial.",
        action("export", "Exportar CSV", "visits", "btn alt") +
        (viewer ? "" : action("check", "Registrar ingreso"))) +
      `<section class="panel">
        <div class="filter">
          <label>Vista<select id="visit-mode"><option value="day">Por día</option><option value="7">Últimos 7 días</option><option value="all">Todo el historial</option></select></label>
          <div id="visit-nav" class="date-nav" aria-label="Navegación por fecha">
            <button id="visit-prev" class="btn alt" type="button">Anterior</button>
            <label><span class="sr-only">Día</span><input type="date" id="visit-date" aria-label="Día" value="${selected}" max="${today()}" min="1900-01-01"></label>
            <button id="visit-next" class="btn alt" type="button">Siguiente</button>
            <button id="visit-today" class="btn alt" type="button">Hoy</button>
          </div>
          <label>Buscar socio<input type="search" id="visit-search" placeholder="Nombre o número" value="${escapeHTML(attendanceQuery)}"></label>
        </div>
        <h2 id="visit-total" class="section-title" aria-live="polite"></h2>
        <div id="log"></div><div id="visit-pagination" class="date-nav pages-nav" hidden>
          <button type="button" id="visit-older" class="btn alt">Página anterior</button>
          <span class="fine" id="visit-page"></span>
          <button type="button" id="visit-newer" class="btn alt">Página siguiente</button>
        </div>
      </section>`;
    const picker = $("#visit-date"), query = $("#visit-search"), mode = $("#visit-mode");
    const setDate = (d) => {
      selected = d > today() ? today() : d < "1900-01-01" ? "1900-01-01" : d;
      picker.value = selected;
      attendancePage = 0;
      show();
    };
    mode.value = attendanceMode;
    function show() {
      attendanceMode = mode.value;
      attendanceQuery = query.value;
      $("#visit-nav").hidden = attendanceMode !== "day";
      $("#visit-prev").disabled = selected <= "1900-01-01";
      $("#visit-next").disabled = selected >= today();
      const list = db.visits.filter((v) =>
        (attendanceMode === "all" || (attendanceMode === "day" ? v.day === selected : v.day >= date(-6) && v.day <= today())) &&
        findText(historical(v.id), attendanceQuery)).sort((a,b) => (b.day + b.time).localeCompare(a.day + a.time));
      const perPage = 20, pages = Math.max(1, Math.ceil(list.length / perPage));
      attendancePage = Math.min(attendancePage, pages - 1);
      const scope = attendanceMode === "day" ? pretty(selected) : attendanceMode === "7" ? "Últimos 7 días" : "Todo el historial";
      $("#visit-total").textContent = scope + " · " + list.length + (list.length === 1 ? " ingreso" : " ingresos");
      $("#log").innerHTML = table(["Fecha", "Hora", "Socio", "Plan registrado", ...(viewer ? [] : [""])],
        list.slice(attendancePage * perPage, (attendancePage + 1) * perPage).map((v) => [
          short(v.day), v.time, historicalPerson(v.id), escapeHTML(v.plan || "—"),
          ...(viewer ? [] : [action("undo", "Anular", db.visits.indexOf(v), "link")]),
        ]));
      $("#visit-pagination").hidden = pages <= 1;
      $("#visit-page").textContent = (attendancePage + 1) + " / " + pages;
      $("#visit-older").disabled = attendancePage === 0;
      $("#visit-newer").disabled = attendancePage + 1 >= pages;
    }
    picker.onchange = () => setDate(picker.value && picker.validity.valid ? picker.value : selected);
    query.oninput = mode.onchange = () => { attendancePage = 0; show(); };
    $("#visit-prev").onclick = () => setDate(add(selected, -1));
    $("#visit-next").onclick = () => setDate(add(selected, 1));
    $("#visit-today").onclick = () => setDate(today());
    $("#visit-older").onclick = () => { attendancePage--; show(); };
    $("#visit-newer").onclick = () => { attendancePage++; show(); };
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
          findText(historical(p.id), $("main input[type=search]").value),
      );
      $("#log").innerHTML =
        `<h2 class="section-title">${money(sum(list))} · ${list.length} cobros</h2>` +
        table(
          ["Fecha", "Socio", "Medio", "Importe", "Vigente hasta"],
          list.map((p) => [
            short(p.day),
            historicalPerson(p.id),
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
    const m = get(id);
    if (!m) return;
    const end = active(m) ? add(m.end, 30) : date(29);
    modal(
      "Registrar cobro",
      `<form><strong>${escapeHTML(m.name)} · ${planLabel(m.plan)}</strong><label>Importe en pesos<input type="number" name="amount" min="1" max="99999999" required value="${db.fees[m.plan]}"></label><label>Medio de pago<select name="method"><option>Efectivo</option><option>Transferencia</option><option>Tarjeta</option></select></label><label>Nuevo vencimiento<input type="date" min="${active(m) ? add(m.end, 1) : today()}" name="end" value="${end}" required></label><p class="fine">Se suman 30 días por defecto. El registro no mueve dinero.</p><button class="btn">Confirmar cobro</button></form>`,
      (v) => {
        m.end = v.end;
        db.payments.unshift({ ...v, id, amount: +v.amount, day: today() });
        done("Cobro registrado y cuota renovada");
      },
    );
  }
  const planMembers = (index) => members().filter((m) => m.plan === index);
  const countLabel = (n) => n + (n === 1 ? " socio" : " socios");
  function planSummary() {
    const plans = db.planNames.map((name, i) => ({ name, i, n: planMembers(i).length }));
    const list = plans.sort((a,b) => b.n - a.n || a.i - b.i).slice(0, 5);
    return list.map(({name, i, n}) => action("planMembers",
      `<span class="fill"><strong>${escapeHTML(name)}</strong><span class="fine">${money(db.fees[i])} por mes</span></span><span class="occupy">${countLabel(n)}</span>`,
      i, "session plan-summary")).join("") || empty("Todavía no hay planes.");
  }
  function planDirectory() {
    $("main").innerHTML =
      head("Planes", "Creá y editá membresías. El total incluye socios con cuota al día y vencida; las bajas no cuentan.",
        viewer ? "" : action("planNew", "Nuevo plan")) +
      '<section class="panel">' + table(["Plan", "Cuota mensual", "Socios asignados", "Al día", "Acciones"],
        db.planNames.map((name,i) => {
          const assigned = planMembers(i);
          return [escapeHTML(name), money(db.fees[i]), countLabel(assigned.length),
            assigned.filter(active).length,
            `<span class="plan-actions">${action("planMembers", "Ver socios", i, "link")}${viewer ? "" : action("planEdit", "Editar plan", i, "link") + action("planRemove", "Quitar plan", i, "link")}</span>`];
        })) + "</section>";
  }
  function editPlan(index) {
    if (viewer) return;
    const editing = Number.isInteger(index);
    if (editing && !db.planNames[index]) return;
    modal(editing ? "Editar plan" : "Nuevo plan",
      `<form><label>Nombre del plan<input name="name" maxlength="45" required value="${editing ? planLabel(index) : ""}"></label>
        <label>Cuota mensual (ARS)<input name="fee" required type="number" min="1" max="99999999" step="1" value="${editing ? db.fees[index] : ""}"></label>
        <p class="fine">Editar la cuota no modifica los cobros ni vencimientos ya registrados.</p>
        <p class="danger" role="alert"></p><button class="btn">Guardar plan</button></form>`, (v) => {
        const name = v.name.trim(), amount = Number(v.fee);
        const fold = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const issue = !name || name.length > 45 ? "Ingresá un nombre válido."
          : db.planNames.some((p,i) => i !== index && fold(p) === fold(name)) ? "Ya existe un plan con ese nombre."
          : !Number.isSafeInteger(amount) || amount < 1 || amount > 99999999 ? "Ingresá una cuota válida en pesos."
          : !editing && db.planNames.length >= 50 ? "Se alcanzó el límite de 50 planes." : "";
        if (issue) { $("dialog .danger").textContent = issue; return; }
        if (editing) { db.planNames[index] = name; db.fees[index] = amount; }
        else { db.planNames.push(name); db.fees.push(amount); }
        done(editing ? "Plan actualizado" : "Plan creado");
      });
  }
  function removePlan(index) {
    if (viewer || !Number.isInteger(index) || !db.planNames[index]) return;
    if (db.planNames.length < 2) {
      modal("No podés quitar el único plan", "<p>Creá otro plan antes de quitar este.</p>");
      return;
    }
    const assigned = planMembers(index), name = planName(index);
    const destinations = db.planNames.map((label, i) => i === index ? "" :
      `<option value="${i}">${escapeHTML(label)}</option>`).join("");
    modal("Quitar plan", `<form>
      <p>Vas a quitar <strong>${escapeHTML(name)}</strong>.</p>
      ${assigned.length ? `<p>Este plan tiene ${countLabel(assigned.length)}. Elegí otro plan para reasignarlos.</p>
        <label>Plan de destino<select name="destination" required><option value="">Elegí un plan</option>${destinations}</select></label>` :
        "<p>No tiene socios asignados.</p>"}
      <p class="fine">Los pagos, vencimientos y asistencias ya registrados se conservan.</p>
      <p class="danger" role="alert"></p><button class="btn">Confirmar y quitar plan</button></form>`, (v) => {
      const destination = v.destination === "" || v.destination == null ? null : Number(v.destination);
      if (assigned.length && (!Number.isInteger(destination) || destination === index || !db.planNames[destination])) {
        $("dialog .danger").textContent = "Elegí un plan de destino válido.";
        return;
      }
      for (const m of members()) {
        const oldIndex = m.plan === index ? destination : m.plan;
        m.plan = oldIndex > index ? oldIndex - 1 : oldIndex;
      }
      db.planNames.splice(index, 1);
      db.fees.splice(index, 1);
      done(assigned.length ? "Plan quitado · socios reasignados" : "Plan quitado");
    });
  }
  function settings() {
    $("main").innerHTML =
      head("Configuración", "Summa Centro de Entrenamiento") +
      `<section class="panel settings"><img src="assets/sum00.jpg" alt="Experiencia Summa, foto del gimnasio"><div class="stack"><h2>Summa Junín</h2><p>Necochea 481 · Sala de musculación y salón de clases</p><a class="link" href="https://www.instagram.com/summa_entrenamiento/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r=".4"/></svg> @summa_entrenamiento</a><p class="warning" data-demo>Demo de uso individual. Los socios, las tarifas, los cobros y los horarios son ficticios. Los cambios se guardan solo en este navegador. No cargues datos personales reales.</p><h3>Tarifas y membresías</h3><p class="fine">Administrá las cuotas y los planes desde su propia sección.</p>${action("plans", "Gestionar planes", "", "btn alt")}${action("reset", '<svg aria-hidden="true" class="lucide lucide-rotate-ccw"   xmlns="http://www.w3.org/2000/svg"   width="24"   height="24"   viewBox="0 0 24 24"   fill="none"   stroke="currentColor"   stroke-width="2"   stroke-linecap="round"   stroke-linejoin="round" >   <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />   <path d="M3 3v5h5" /> </svg> Restablecer demo', "", "btn alt")}</div></section>`;
  }
  function download(type) {
    const rows =
      type === "members"
        ? [
            ["Socio", "Nombre", "Teléfono", "Plan", "Vence", "Estado"],
            ...members().map((m) => [
              m.id,
              m.name,
              m.phone,
              planName(m.plan),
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
                historical(p.id).name,
                p.amount,
                p.method,
                p.end,
              ]),
            ]
          : [
              ["Día", "Hora", "Socio", "Nombre"],
              ...db.visits.map((v) => [v.day, v.time, v.id, historical(v.id).name]),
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
    [dashboard, directory, attendance, planDirectory, payments, settings][page]();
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
          'main [data-action="new"],main [data-action="check"],main [data-action="cash"],main [data-action="planNew"],main [data-action="planEdit"],main [data-action="planRemove"],main [data-action="undo"]',
        ).forEach((e) => (e.hidden = true));
    }
  }
  function go(n, filter = "", opts = {}) {
    page = n;
    tab = filter;
    directoryPlan = opts.plan ?? null;
    selected = opts.day ?? today();
    if (n === 2) {
      attendanceMode = opts.mode ?? "day";
      attendanceQuery = "";
      attendancePage = 0;
    }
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
    history: () => go(2, "", { mode: "all" }),
    plans: () => go(3),
    planMembers: (plan) => go(1, "", { plan }),
    planNew: () => editPlan(),
    planEdit: editPlan,
    planRemove: removePlan,
    new: () => edit(0),
    edit,
    profile,
    enter,
    pay,
    removeMember: (id) => {
      const m = get(id);
      if (!m || viewer || !confirm("¿Quitar a " + m.name + "? Se conservarán sus asistencias y cobros.")) return;
      db.removedMembers.push({ id, name: m.name });
      db.members = db.members.filter((x) => x.id !== id);
      db.classes.filter((c) => c.day >= today()).forEach((c) => {
        c.ids = c.ids.filter((i) => i !== id);
      });
      done("Socio quitado · historial conservado");
    },
    undo: (id) => {
      if (confirm("¿Anular este ingreso?")) {
        db.visits.splice(id, 1);
        done("Ingreso anulado");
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
          "removeMember",
          "planNew",
          "planEdit",
          "planRemove",
          "new",
          "edit",
          "enter",
          "check",
          "cash",
          "undo",
          "reset",
        ].includes(b.dataset.action))
    ) {
      alert("Acceso de solo lectura");
      return;
    }
    if (b.dataset.visitDay) return go(2, "", { day: b.dataset.visitDay });
    if (b.dataset.go !== undefined) go(+b.dataset.go);
    if (b.dataset.action === "export") download(b.dataset.id);
    else if (b.dataset.action && Object.hasOwn(actions, b.dataset.action)) actions[b.dataset.action](+b.dataset.id);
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
        db = migrate(JSON.parse(e.newValue));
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
