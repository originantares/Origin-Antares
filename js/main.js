(function() {
    var DATA = {
        "st": {
            "0": {
                "A": "transition: background 0.45s, backdrop-filter 0.45s, box-shadow 0.45s, border-color 0.45s; background: transparent; backdrop-filter: none; border-bottom: 1px solid transparent; box-shadow: none;",
                "B": "transition: background 0.45s, backdrop-filter 0.45s, box-shadow 0.45s, border-color 0.45s; background: linear-gradient(180deg, hsl(var(--oa-bg)/0.88) 0%, hsl(var(--oa-bg)/0.78) 100%); backdrop-filter: blur(28px) saturate(180%); border-bottom: 1px solid hsl(var(--oa-glass-border)/0.1); box-shadow: 0 1px 0 hsl(var(--oa-glass-border)/0.05), 0 8px 40px hsl(var(--oa-bg)/0.45);"
            },
            "1": {
                "A": "opacity: 0; transition: opacity 0.45s; background: linear-gradient(90deg, transparent 0%, hsl(var(--oa-glass-border)/0.35) 40%, hsl(var(--oa-glass-border)/0.2) 60%, transparent 100%);",
                "B": "opacity: 1; transition: opacity 0.45s; background: linear-gradient(90deg, transparent 0%, hsl(var(--oa-glass-border)/0.35) 40%, hsl(var(--oa-glass-border)/0.2) 60%, transparent 100%);"
            },
            "2": {
                "A": "top: 8px; left: 50%; transform: translateX(-50%); transition: top 0.5s cubic-bezier(0.22, 1, 0.36, 1), left 0.5s cubic-bezier(0.22, 1, 0.36, 1), transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); z-index: 10;",
                "B": "top: 12px; left: 16px; transform: none; transition: top 0.5s cubic-bezier(0.22, 1, 0.36, 1), left 0.5s cubic-bezier(0.22, 1, 0.36, 1), transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); z-index: 10;"
            },
            "48": {
                "A": "display: flex; justify-content: flex-start; padding-left: 2.5rem; padding-top: 0.75rem; padding-bottom: 0px; transition: padding 0.5s cubic-bezier(0.22, 1, 0.36, 1);",
                "B": "display: flex; justify-content: center; padding-left: 0px; padding-top: 1.25rem; padding-bottom: 0.5rem; transition: padding 0.5s cubic-bezier(0.22, 1, 0.36, 1);"
            },
            "50": {
                "A": "max-height: 180px; max-width: 640px; min-width: 0px; transition: max-height 0.5s cubic-bezier(0.22, 1, 0.36, 1), max-width 0.5s cubic-bezier(0.22, 1, 0.36, 1); filter: none; width: auto;",
                "B": "max-height: 120px; max-width: 480px; min-width: 320px; transition: max-height 0.5s cubic-bezier(0.22, 1, 0.36, 1), max-width 0.5s cubic-bezier(0.22, 1, 0.36, 1); filter: none; width: auto;"
            },
            "51": {
                "A": "justify-content: flex-end; padding-bottom: 0px; min-height: 56px; margin-top: -120px; transition: padding-bottom 0.4s, min-height 0.4s, margin-top 0.4s; position: relative;",
                "B": "justify-content: center; padding-bottom: 1rem; min-height: auto; margin-top: 0px; transition: padding-bottom 0.4s, min-height 0.4s, margin-top 0.4s; position: relative;"
            }
        },
        "panel": "<div class=\"md:hidden mx-4 mb-3 rounded-2xl overflow-hidden\" style=\"background: hsl(var(--oa-glass-dark)/0.94); backdrop-filter: blur(28px) saturate(180%); border: 1px solid hsl(var(--oa-glass-border)/0.12); box-shadow: 0 8px 32px hsl(var(--oa-bg)/0.5), inset 0 1px 0 hsl(var(--oa-glass-border)/0.08); opacity: 1; transform: none;\"><nav aria-label=\"Mobile navigation\" class=\"flex flex-col p-4 gap-1\"><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl transition-all duration-150\" href=\"index.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-cyan)); background: hsl(var(--oa-glass-bg)/0.07);\">Home</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl transition-all duration-150\" href=\"about.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.72); background: transparent;\">About Us</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl transition-all duration-150\" href=\"defence.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.72); background: transparent;\">Defence</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl transition-all duration-150\" href=\"stellarsat.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.72); background: transparent;\">StellarSat</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl transition-all duration-150\" href=\"products.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.72); background: transparent;\">Products</a><div class=\"px-4 pt-3 pb-1\"><span class=\"text-xs tracking-[0.3em]\" style=\"color: hsl(var(--oa-glass-bg)/0.3); font-family: var(--font-sans);\">MORE</span></div><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"education.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.65); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Education Wing</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"research.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.65); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Research</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"events.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.65); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Events</a><a class=\"px-4 py-3 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"careers.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.65); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Careers</a><div class=\"h-px my-2 rounded-full\" style=\"background: hsl(var(--oa-glass-border)/0.08);\"></div><a class=\"mx-2 py-3 text-center text-sm font-semibold tracking-widest rounded-full transition-all duration-150\" href=\"contact.html\" style=\"color: hsl(var(--oa-cyan)); background: hsl(var(--oa-glass-bg)/0.1); border: 1px solid hsl(var(--oa-glass-border)/0.22); font-family: var(--font-sans);\">CONTACT</a></nav></div>",
        "btnOpen": "<button class=\"md:hidden text-white p-1.5 z-10\" aria-label=\"Close menu\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg></button>",
        "btnClosed": "<button class=\"md:hidden text-white p-1.5 z-10\" aria-label=\"Open menu\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu\"><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line></svg></button>",
        "moreDd": "<div class=\"absolute top-full mt-3 left-1/2 -translate-x-1/2 rounded-2xl overflow-hidden min-w-[200px]\" style=\"background: hsl(var(--oa-glass-dark)/0.94); backdrop-filter: blur(28px) saturate(180%); border: 1px solid hsl(var(--oa-glass-border)/0.12); box-shadow: 0 8px 32px hsl(var(--oa-bg)/0.6), inset 0 1px 0 hsl(var(--oa-glass-border)/0.08); opacity: 1; transform: none;\"><div class=\"h-px w-full\" style=\"background: linear-gradient(90deg, transparent, hsl(var(--oa-glass-border)/0.2), transparent);\"></div><div class=\"p-2 flex flex-col gap-0.5\"><a class=\"px-4 py-2.5 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"education.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.7); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Education Wing</a><a class=\"px-4 py-2.5 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"research.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.7); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Research</a><a class=\"px-4 py-2.5 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"events.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.7); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Events</a><a class=\"px-4 py-2.5 text-sm tracking-widest rounded-xl flex items-center gap-3 transition-all duration-150\" href=\"careers.html\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.7); background: transparent;\"><span class=\"w-1 h-1 rounded-full shrink-0\" style=\"background: hsl(var(--oa-glass-bg)/0.3);\"></span>Careers</a></div></div>",
        "moreOpen": "<button class=\"flex items-center gap-1 px-4 py-1.5 text-sm tracking-widest font-medium transition-colors duration-150\" aria-expanded=\"true\" aria-haspopup=\"true\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-cyan)); background: none; border-width: medium medium 1px; border-style: none none solid; border-color: currentcolor currentcolor transparent; border-image: none; cursor: pointer;\">More<span style=\"display: flex; transform: rotate(180deg);\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down\"><path d=\"m6 9 6 6 6-6\"></path></svg></span></button>",
        "moreClosed": "<button class=\"flex items-center gap-1 px-4 py-1.5 text-sm tracking-widest font-medium transition-colors duration-150\" aria-expanded=\"false\" aria-haspopup=\"true\" style=\"font-family: var(--font-sans); color: hsl(var(--oa-glass-bg)/0.72); background: none; border-width: medium medium 1px; border-style: none none solid; border-color: currentcolor currentcolor transparent; border-image: none; cursor: pointer;\">More<span style=\"display: flex; transform: none;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-chevron-down\"><path d=\"m6 9 6 6 6-6\"></path></svg></span></button>"
    };
    var hdr = document.querySelector('header');
    if (!hdr) return;
    var els = [].slice.call(document.querySelectorAll('header, header *'));
    var ST = DATA.st,
        scrolled = null,
        LOGO_H = 0;

    function setState(s) {
        if (s === scrolled) return;
        scrolled = s;
        Object.keys(ST).forEach(function(i) {
            var el = els[+i];
            if (el) el.setAttribute('style', s ? ST[i].B : ST[i].A);
        });
        if (LOGO_H && els[50]) els[50].style.height = LOGO_H + 'px';
    }

    function onScroll() {
        setState(window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, {
        passive: true
    });
    onScroll();

    function fixLogo() {
        var im = els[50];
        if (!im) return;
        im.style.height = '';
        var lh = im.getBoundingClientRect().height;
        if (lh > 0) {
            LOGO_H = lh * 1.4;
            im.style.height = LOGO_H + 'px';
        }
    }
    (function() {
        var im = els[50];
        if (!im) return;
        if (im.complete && im.naturalWidth) fixLogo();
        else im.addEventListener('load', fixLogo);
    })();
    /* satellite */
    var sat = els[3],
        ePath = els[18],
        eThrust = els[19],
        ePlume = els[20],
        eCore = els[21],
        eLed = els[22],
        panels = [els[23], els[30]],
        tw = [els[45], els[46], els[47]];
    var travelX = 600;

    function measure() {
        travelX = Math.max(200, hdr.offsetWidth - 72 - 16 - 24);
    }
    measure();
    window.addEventListener('resize', measure);

    function interp(p, xs, ys) {
        if (p <= xs[0]) return ys[0];
        for (var i = 1; i < xs.length; i++) {
            if (p <= xs[i]) {
                var t = (p - xs[i - 1]) / (xs[i] - xs[i - 1]);
                return ys[i - 1] + t * (ys[i] - ys[i - 1]);
            }
        }
        return ys[ys.length - 1];
    }

    function prog() {
        var m = document.documentElement.scrollHeight - window.innerHeight;
        return m > 0 ? Math.min(1, Math.max(0, window.scrollY / m)) : 0;
    }
    var pos = prog(),
        vel = 0,
        last = performance.now();

    function setA(el, k, v) {
        if (el) el.setAttribute(k, v);
    }

    function frame(now) {
        var dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        var target = prog();
        var n = Math.max(1, Math.ceil(dt / 0.004)),
            h = dt / n;
        for (var i = 0; i < n; i++) {
            var a = 32 * (target - pos) - 24 * vel;
            vel += a * h;
            pos += vel * h;
        }
        var p = pos,
            t = now / 1000;
        var x = interp(p, [0, 1], [0, travelX]),
            y = interp(p, [0, .4, 1], [0, 12, 0]),
            r = interp(p, [0, .35, .7, 1], [0, 20, 14, 10]);
        var pa = interp(p, [0, .4, 1], [0, 16, 12]),
            thr = interp(p, [0, .1, 1], [0, 1, 1]),
            prx = interp(p, [0, .3, 1], [3, 8, 6]),
            glow = interp(p, [0, .15, 1], [0, 1, .8]),
            so = interp(p, [0, .06], [.4, 1]);
        if (sat) {
            sat.style.transform = 'translateX(' + x + 'px) translateY(' + y + 'px) rotate(' + r + 'deg)';
            sat.style.opacity = so;
        }
        setA(ePath, 'opacity', glow);
        setA(eThrust, 'opacity', thr);
        setA(ePlume, 'rx', prx);
        setA(ePlume, 'opacity', glow);
        panels.forEach(function(g) {
            if (g) g.style.transform = 'rotate(' + pa + 'deg)';
        });
        setA(eCore, 'rx', 2.6 + 0.4 * Math.sin(t * 7));
        setA(eCore, 'opacity', 0.72 + 0.22 * Math.sin(t * 5));
        setA(eLed, 'opacity', 0.815 + 0.185 * Math.sin(t * 6));
        tw.forEach(function(c, i) {
            setA(c, 'opacity', 0.55 + 0.32 * Math.sin(t * (1.6 + i * 0.7) + i * 2));
        });
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    /* menus */
    function mk(html) {
        var t = document.createElement('template');
        t.innerHTML = html.trim();
        return t.content.firstElementChild;
    }

    function curFile() {
        var f = location.pathname.split('/').pop();
        return /\.html$/.test(f) ? f : 'index.html';
    }

    function hrefFile(a) {
        return (a.getAttribute('href') || '').split('#')[0];
    }

    function applyActive(root) {
        var links = [].slice.call(root.querySelectorAll('a'));
        var cur = curFile();
        var act = links.filter(function(a) {
                return hrefFile(a) === 'index.html';
            })[0],
            ina = links.filter(function(a) {
                return hrefFile(a) !== 'index.html' && hrefFile(a) !== '#';
            })[0];
        if (!act || !ina) return;
        var A = {
                c: act.className,
                s: act.getAttribute('style') || ''
            },
            I = {
                c: ina.className,
                s: ina.getAttribute('style') || ''
            };
        links.forEach(function(a) {
            var f = hrefFile(a);
            if (f === '#' || f === '') return;
            if (a.className !== A.c && a.className !== I.c) return;
            var on = (f === cur);
            a.className = on ? A.c : I.c;
            a.setAttribute('style', on ? A.s : I.s);
        });
    }

    function syncAttrs(el, src) {
        [].slice.call(el.attributes).forEach(function(a) {
            el.removeAttribute(a.name)
        });
        [].slice.call(src.attributes).forEach(function(a) {
            el.setAttribute(a.name, a.value)
        });
        el.innerHTML = src.innerHTML;
    }

    function fadeIn(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-8px)';
        el.style.transition = 'opacity .25s ease, transform .25s cubic-bezier(.22,1,.36,1)';
        requestAnimationFrame(function() {
            requestAnimationFrame(function() {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
        });
    }

    function fadeOut(el, cb) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-8px)';
        setTimeout(function() {
            el.remove();
            if (cb) cb();
        }, 220);
    }
    var panelEl = null;

    function menuBtn() {
        return hdr.querySelector('button[aria-label="Open menu"],button[aria-label="Close menu"]');
    }

    function toggleMenu() {
        var b = menuBtn();
        if (!b) return;
        if (panelEl) {
            var pe = panelEl;
            panelEl = null;
            syncAttrs(b, mk(DATA.btnClosed));
            fadeOut(pe);
        } else {
            panelEl = mk(DATA.panel);
            applyActive(panelEl);
            hdr.appendChild(panelEl);
            fadeIn(panelEl);
            syncAttrs(b, mk(DATA.btnOpen));
        }
    }

    function closeMore() {
        var dd = hdr.querySelector('[data-dd]');
        if (!dd) return;
        var btn = dd.parentElement.querySelector('button');
        if (btn) syncAttrs(btn, mk(DATA.moreClosed));
        fadeOut(dd);
    }

    function toggleMore(btn) {
        var host = btn.parentElement;
        if (host.querySelector('[data-dd]')) {
            closeMore();
            return;
        }
        var dd = mk(DATA.moreDd);
        dd.setAttribute('data-dd', '1');
        host.appendChild(dd);
        syncAttrs(btn, mk(DATA.moreOpen));
        fadeIn(dd);
    }
    document.addEventListener('click', function(e) {
        var b = e.target.closest && e.target.closest('header button');
        if (b) {
            var lab = b.getAttribute('aria-label') || '';
            if (lab === 'Open menu' || lab === 'Close menu') {
                toggleMenu();
                return;
            }
            if (b.textContent.trim() === 'More') {
                toggleMore(b);
                return;
            }
        }
        if (!(e.target.closest && e.target.closest('[data-dd]'))) closeMore();
        var a = e.target.closest && e.target.closest('header a');
        if (a && panelEl && panelEl.contains(a)) {
            panelEl = null;
        }
    });
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMore();
            if (panelEl) toggleMenu();
        }
    });
    /* cookie banner */
    var choice = null;
    try {
        choice = localStorage.getItem('cookie-choice')
    } catch (e) {}
    [].forEach.call(document.querySelectorAll('button'), function(b) {
        var t = b.textContent.trim();
        if (t !== 'Accept' && t !== 'Decline') return;
        var box = b.closest('[class*="fixed"]');
        if (!box) return;
        if (choice) {
            box.remove();
            return;
        }
        b.addEventListener('click', function() {
            box.style.transition = 'opacity .3s, transform .3s';
            box.style.opacity = '0';
            box.style.transform = 'translateY(20px)';
            setTimeout(function() {
                box.remove()
            }, 300);
            try {
                localStorage.setItem('cookie-choice', t)
            } catch (e) {}
        });
    });
    /* scroll reveal */
    var hid = [].filter.call(document.querySelectorAll('#app [style]'), function(e) {
        return e.style.opacity === '0' && !e.closest('header');
    });
    hid.forEach(function(e) {
        e.style.transition = 'opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)';
    });

    function show(e) {
        e.style.opacity = '1';
        e.style.transform = 'none';
    }
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function(es) {
            es.forEach(function(en) {
                if (en.isIntersecting) {
                    show(en.target);
                    io.unobserve(en.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -6% 0px'
        });
        hid.forEach(function(e) {
            io.observe(e)
        });
    } else hid.forEach(show);
    var v = document.querySelector('video');
    if (v) {
        v.muted = true;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function() {});
    }
})();
