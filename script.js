const MENU_ITEMS = {
    antipasti: [
        {
            name: "Caponata siciliana",
            desc: "Berenjenas, apio, tomate, aceitunas verdes y alcaparras con aceite de oliva extra virgen.",
            price: "$8.400",
            tag: "Apto vegetariano",
            img: "./assets/caponata.jpg"
        },
        {
            name: "Burrata & pomodori arrosto",
            desc: "Burrata cremosa acompañada de tomates cherry asados, albahaca fresca y pan de masa madre.",
            price: "$11.200",
            tag: "Clásico de la casa",
            img: "./assets/burrata.jpg"
        },
        {
            name: "Carpaccio di salmone & agrumi",
            desc: "Finas láminas marinadas con alcaparras, cebolla morada, aceite de oliva y cítricos.",
            price: "$12.500",
            tag: "Fresco del día",
            img: "./assets/carpachio.jpg"
        },
        {
            name: "Polpette al sugo",
            desc: "Albóndigas caseras cocidas a fuego lento en salsa de tomate natural con hierbas.",
            price: "$9.800",
            tag: "Receta de la abuela",
            img: "./assets/polpete.jpg"
        }
    ],
    pastas: [
        {
            name: "Tagliatelle al ragù",
            desc: "Pasta fresca al huevo hecha en casa con ragù cocido a fuego lento y queso rallado.",
            price: "$14.600",
            tag: "Pasta fresca",
            img: "./assets/tagliatele.jpg"
        },
        {
            name: "Gnocchi di patata al pomodoro",
            desc: "Ñoquis livianos de papa con salsa de tomate natural, albahaca fresca y queso estacionado.",
            price: "$13.400",
            tag: "Vegetariano",
            img: "./assets/gnpchi.jpg"
        },
        {
            name: "Risotto mantecato al parmigiano",
            desc: "Arroz cremoso cocido lentamente con caldo aromático, manteca fría y queso estacionado.",
            price: "$15.200",
            tag: "Sin TACC",
            img: "./assets/risoto.jpg"
        },
        {
            name: "Lasagna alla Veneziana",
            desc: "Capas alternadas de pasta, ragù, bechamel suave y gratinado dorado al horno.",
            price: "$15.800",
            tag: "Favorito",
            img: "./assets/lasagna.jpg"
        }
    ],
    dolci: [
        {
            name: "Tiramisù classico",
            desc: "Vainillas bañadas en espresso recién molido, crema de mascarpone y cacao amargo.",
            price: "$7.900",
            tag: "Hecho en el día",
            img: "./assets/tiramisu.jpg"
        },
        {
            name: "Panna cotta ai frutti rossi",
            desc: "Crema cocida sedosa con coulis artesanal de frutos rojos y hojas de menta.",
            price: "$7.400",
            tag: "Sin TACC",
            img: "./assets/pnacotta.jpg"
        },
        {
            name: "Pinot Grigio · Copa o Botella",
            desc: "Vino blanco fresco y equilibrado, ideal para acompañar antipasti, pastas y pescados.",
            price: "$6.800",
            tag: "Cantina",
            img: "./assets/pannot.jpg"
        },
        {
            name: "Doppio espresso",
            desc: "Café italiano intenso con crema dorada para cerrar la comida como en Venecia.",
            price: "$5.200",
            tag: "Sobremesa",
            img: "./assets/coppio.jpg"
        }
    ]
};

const ACTIVE_TAB_CLASSES = ["bg-osteria-dark", "text-gold", "border-gold"];
const INACTIVE_TAB_CLASSES = ["bg-surface", "text-ink", "border-ink/15", "hover:border-barolo"];

document.addEventListener("DOMContentLoaded", () => {
    try {
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    } catch (err) {
        console.warn("Lucide no disponible:", err);
    }

    try {
        if (window.AOS && typeof window.AOS.init === "function") {
            window.AOS.init({
                duration: 600,
                once: true,
                offset: 40,
                disable: false
            });
        } else {
            document.querySelectorAll("[data-aos]").forEach((el) => {
                el.style.opacity = "1";
                el.style.transform = "none";
            });
        }
    } catch (err) {
        console.warn("AOS no disponible:", err);
        document.querySelectorAll("[data-aos]").forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
        });
    }

    // Menú móvil
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", () => {
            const expanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!expanded));
            mobileMenu.hidden = expanded;
        });

        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.setAttribute("aria-expanded", "false");
                mobileMenu.hidden = true;
            });
        });
    }

    // Tabs de la carta con clases Tailwind
    const tabButtons = document.querySelectorAll(".tab-btn");
    const menuPanel = document.getElementById("menuPanel");

    function renderMenuTab(category) {
        const items = MENU_ITEMS[category] || [];
        if (!menuPanel) return;

        menuPanel.innerHTML = items
            .map(
                (item) => `
                <article class="group flex items-start gap-4 p-4 rounded-xl bg-canvas border border-ink/10 hover:border-gold/50 hover:shadow-card transition-all duration-200">
                    <div class="shrink-0 w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] rounded-xl overflow-hidden border border-gold/40 bg-surface">
                        <img
                            src="${item.img}"
                            alt="${item.name}"
                            loading="lazy"
                            class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-115"
                        />
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex justify-between items-baseline gap-3">
                            <h4 class="font-display font-semibold text-xl text-ink leading-snug mb-1">${item.name}</h4>
                            <span class="font-bold text-barolo whitespace-nowrap text-sm sm:text-base">${item.price}</span>
                        </div>
                        <p class="text-ink-muted text-xs sm:text-sm leading-relaxed">${item.desc}</p>
                        <span class="inline-block mt-2 text-xs font-semibold text-olive bg-olive-tint px-2.5 py-0.5 rounded-full">
                            ${item.tag}
                        </span>
                    </div>
                </article>
            `
            )
            .join("");
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabButtons.forEach((b) => {
                b.setAttribute("aria-selected", "false");
                b.classList.remove(...ACTIVE_TAB_CLASSES);
                b.classList.add(...INACTIVE_TAB_CLASSES);
            });
            btn.setAttribute("aria-selected", "true");
            btn.classList.remove(...INACTIVE_TAB_CLASSES);
            btn.classList.add(...ACTIVE_TAB_CLASSES);
            renderMenuTab(btn.dataset.tab);
        });
    });

    renderMenuTab("antipasti");

    // Modal de reserva
    const modal = document.getElementById("reservaModal");
    const openBtns = document.querySelectorAll(".open-reserva-btn");
    const closeBtn = document.getElementById("closeModalBtn");
    const reservaForm = document.getElementById("reservaForm");
    const confirmationBox = document.getElementById("reservaConfirmation");
    const confirmationText = document.getElementById("confirmationText");
    const newReservaBtn = document.getElementById("newReservaBtn");
    const fechaInput = document.getElementById("fechaInput");

    if (fechaInput) {
        const today = new Date().toISOString().split("T")[0];
        fechaInput.min = today;
        fechaInput.value = today;
    }

    function openModal() {
        if (!modal) return;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    openBtns.forEach((btn) => btn.addEventListener("click", openModal));
    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) {
            closeModal();
        }
    });

    reservaForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(reservaForm);
        const nombre = data.get("nombre");
        const personas = data.get("personas");
        const fecha = data.get("fecha");
        const turno = data.get("turno");

        if (confirmationText) {
            confirmationText.textContent = `${nombre}, anotamos tu mesa para ${personas} el ${fecha} (${turno}).`;
        }
        reservaForm.hidden = true;
        if (confirmationBox) confirmationBox.hidden = false;
    });

    newReservaBtn?.addEventListener("click", () => {
        reservaForm?.reset();
        if (fechaInput) {
            const today = new Date().toISOString().split("T")[0];
            fechaInput.value = today;
        }
        if (confirmationBox) confirmationBox.hidden = true;
        if (reservaForm) reservaForm.hidden = false;
    });
});