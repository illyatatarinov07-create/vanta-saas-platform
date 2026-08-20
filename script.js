/**
 * VANTA — Performance Intelligence Platform
 * Pure Vanilla JavaScript Module Engine
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. DATA DEFINITIONS & DASHBOARD STATE
     ========================================================================== */

  const DASHBOARD_DATA = {
    // 7 DAYS DATASET
    '7d': {
      revenue: {
        title: 'Gross Revenue Trajectory (7-Day Velocity)',
        sub: 'Real-time billing processor events & active invoices',
        value: '$68,410',
        trend: '+22.8%',
        trendFavorable: true,
        points: [
          { label: 'Mon', val: 7800, formatted: '$7,800' },
          { label: 'Tue', val: 9200, formatted: '$9,200' },
          { label: 'Wed', val: 8900, formatted: '$8,900' },
          { label: 'Thu', val: 11400, formatted: '$11,400' },
          { label: 'Fri', val: 10200, formatted: '$10,200' },
          { label: 'Sat', val: 9800, formatted: '$9,800' },
          { label: 'Sun', val: 11110, formatted: '$11,110' }
        ],
        benchmark: [7200, 7500, 8100, 8900, 9100, 8700, 9400]
      },
      users: {
        title: 'Active Daily Users (7-Day Velocity)',
        sub: 'Unique logged-in workspace sessions across clients',
        value: '19,840',
        trend: '+15.4%',
        trendFavorable: true,
        points: [
          { label: 'Mon', val: 16200, formatted: '16,200' },
          { label: 'Tue', val: 17100, formatted: '17,100' },
          { label: 'Wed', val: 18400, formatted: '18,400' },
          { label: 'Thu', val: 19100, formatted: '19,100' },
          { label: 'Fri', val: 18900, formatted: '18,900' },
          { label: 'Sat', val: 17600, formatted: '17,600' },
          { label: 'Sun', val: 19840, formatted: '19,840' }
        ],
        benchmark: [15000, 15800, 16200, 17000, 16900, 16100, 17200]
      },
      conversion: {
        title: 'Funnel Conversion (7-Day Velocity)',
        sub: 'Ad click to qualified workspace creation',
        value: '5.12%',
        trend: '+0.88%',
        trendFavorable: true,
        points: [
          { label: 'Mon', val: 4.2, formatted: '4.20%' },
          { label: 'Tue', val: 4.5, formatted: '4.50%' },
          { label: 'Wed', val: 4.4, formatted: '4.40%' },
          { label: 'Thu', val: 4.9, formatted: '4.90%' },
          { label: 'Fri', val: 4.8, formatted: '4.80%' },
          { label: 'Sat', val: 5.0, formatted: '5.00%' },
          { label: 'Sun', val: 5.12, formatted: '5.12%' }
        ],
        benchmark: [3.9, 4.1, 4.0, 4.3, 4.2, 4.4, 4.5]
      },
      cac: {
        title: 'Customer Acquisition Cost (7-Day Blended)',
        sub: 'Total ad spend divided by new activated accounts',
        value: '$39.20',
        trend: '-12.4%',
        trendFavorable: true,
        points: [
          { label: 'Mon', val: 46.0, formatted: '$46.00' },
          { label: 'Tue', val: 44.5, formatted: '$44.50' },
          { label: 'Wed', val: 43.0, formatted: '$43.00' },
          { label: 'Thu', val: 41.2, formatted: '$41.20' },
          { label: 'Fri', val: 40.8, formatted: '$40.80' },
          { label: 'Sat', val: 40.1, formatted: '$40.10' },
          { label: 'Sun', val: 39.2, formatted: '$39.20' }
        ],
        benchmark: [48.0, 47.5, 46.0, 45.0, 44.5, 44.0, 43.5]
      }
    },

    // 30 DAYS DATASET (DEFAULT)
    '30d': {
      revenue: {
        title: 'Gross Revenue Trajectory (30-Day Consolidated)',
        sub: 'Consolidated pipeline and payment processor telemetry',
        value: '$284,920',
        trend: '+18.4%',
        trendFavorable: true,
        points: [
          { label: 'Week 1', val: 54000, formatted: '$54,000' },
          { label: 'Week 2', val: 68200, formatted: '$68,200' },
          { label: 'Week 3', val: 76400, formatted: '$76,400' },
          { label: 'Week 4', val: 86320, formatted: '$86,320' }
        ],
        benchmark: [48000, 56000, 62000, 71000]
      },
      users: {
        title: 'Active Users (30-Day Aggregation)',
        sub: 'Monthly active accounts across all connected workspaces',
        value: '18,429',
        trend: '+12.1%',
        trendFavorable: true,
        points: [
          { label: 'Week 1', val: 14200, formatted: '14,200' },
          { label: 'Week 2', val: 15800, formatted: '15,800' },
          { label: 'Week 3', val: 17100, formatted: '17,100' },
          { label: 'Week 4', val: 18429, formatted: '18,429' }
        ],
        benchmark: [13000, 14100, 15000, 16200]
      },
      conversion: {
        title: 'Conversion Rate (30-Day Funnel)',
        sub: 'Aggregate product trial conversion across web and mobile',
        value: '4.82%',
        trend: '+0.64%',
        trendFavorable: true,
        points: [
          { label: 'Week 1', val: 4.10, formatted: '4.10%' },
          { label: 'Week 2', val: 4.35, formatted: '4.35%' },
          { label: 'Week 3', val: 4.60, formatted: '4.60%' },
          { label: 'Week 4', val: 4.82, formatted: '4.82%' }
        ],
        benchmark: [3.80, 4.00, 4.15, 4.30]
      },
      cac: {
        title: 'Blended Acquisition Cost (30-Day Window)',
        sub: 'Paid search, programmatic & social blended CAC',
        value: '$42.80',
        trend: '-8.2%',
        trendFavorable: true,
        points: [
          { label: 'Week 1', val: 49.50, formatted: '$49.50' },
          { label: 'Week 2', val: 46.20, formatted: '$46.20' },
          { label: 'Week 3', val: 44.10, formatted: '$44.10' },
          { label: 'Week 4', val: 42.80, formatted: '$42.80' }
        ],
        benchmark: [52.00, 50.10, 48.00, 46.50]
      }
    },

    // 90 DAYS DATASET
    '90d': {
      revenue: {
        title: 'Gross Revenue Trajectory (Quarterly View)',
        sub: 'Historical quarterly growth velocity and retention renewal',
        value: '$812,400',
        trend: '+34.2%',
        trendFavorable: true,
        points: [
          { label: 'Month 1', val: 210000, formatted: '$210,000' },
          { label: 'Month 2', val: 278000, formatted: '$278,000' },
          { label: 'Month 3', val: 324400, formatted: '$324,400' }
        ],
        benchmark: [180000, 220000, 260000]
      },
      users: {
        title: 'Active Workspaces (Quarterly Expansion)',
        sub: 'Total cumulative accounts operating on platform',
        value: '42,910',
        trend: '+28.6%',
        trendFavorable: true,
        points: [
          { label: 'Month 1', val: 28000, formatted: '28,000' },
          { label: 'Month 2', val: 35400, formatted: '35,400' },
          { label: 'Month 3', val: 42910, formatted: '42,910' }
        ],
        benchmark: [24000, 29000, 34000]
      },
      conversion: {
        title: 'Conversion Ratio (Quarterly Trend)',
        sub: 'Long-term baseline conversion stabilization',
        value: '4.95%',
        trend: '+1.15%',
        trendFavorable: true,
        points: [
          { label: 'Month 1', val: 3.90, formatted: '3.90%' },
          { label: 'Month 2', val: 4.45, formatted: '4.45%' },
          { label: 'Month 3', val: 4.95, formatted: '4.95%' }
        ],
        benchmark: [3.50, 3.85, 4.10]
      },
      cac: {
        title: 'Long-term Unit Economics (90-Day CAC)',
        sub: 'Blended cost to acquire across enterprise and self-serve',
        value: '$38.40',
        trend: '-16.5%',
        trendFavorable: true,
        points: [
          { label: 'Month 1', val: 48.00, formatted: '$48.00' },
          { label: 'Month 2', val: 42.50, formatted: '$42.50' },
          { label: 'Month 3', val: 38.40, formatted: '$38.40' }
        ],
        benchmark: [54.00, 49.00, 45.00]
      }
    }
  };

  const appState = {
    selectedPeriod: '30d',
    selectedMetric: 'revenue',
    billingAnnual: false
  };

  /* ==========================================================================
     2. HELPER UTILITIES
     ========================================================================== */

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('is-active');
    });

    setTimeout(() => {
      toast.classList.remove('is-active');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 3500);
  }

  /* ==========================================================================
     3. STICKY HEADER & MOBILE NAVIGATION
     ========================================================================== */

  function initHeader() {
    const header = document.getElementById('site-header');
    const hamburger = document.getElementById('hamburger-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    // Scroll listener for sticky header background
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });

    // Hamburger toggle
    if (hamburger && drawer) {
      hamburger.addEventListener('click', () => {
        const isOpen = drawer.classList.contains('is-open');
        if (isOpen) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      hamburger.classList.add('is-active');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });

    // Close mobile menu on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ==========================================================================
     4. INTERACTIVE SVG CHART GENERATOR
     ========================================================================== */

  function renderChart() {
    const periodData = DASHBOARD_DATA[appState.selectedPeriod];
    if (!periodData) return;
    const metricData = periodData[appState.selectedMetric];
    if (!metricData) return;

    // Update Titles and labels
    const chartTitle = document.getElementById('chart-main-title');
    const chartSubtitle = document.getElementById('chart-sub-label');
    if (chartTitle) chartTitle.textContent = metricData.title;
    if (chartSubtitle) chartSubtitle.textContent = metricData.sub;

    // Update Top Summary metric cards with current period data
    ['revenue', 'users', 'conversion', 'cac'].forEach(metricKey => {
      const current = periodData[metricKey];
      const valEl = document.getElementById(`metric-val-${metricKey}`);
      const trendEl = document.getElementById(`metric-trend-${metricKey}`);
      if (valEl) valEl.textContent = current.value;
      if (trendEl) {
        const isDown = current.trend.startsWith('-');
        const arrow = isDown ? '↓' : '↑';
        const suffix = metricKey === 'cac' ? 'CAC efficiency' : 'vs prev period';
        trendEl.innerHTML = `<span class="trend-arrow">${arrow}</span> ${current.trend} <span class="trend-period">${suffix}</span>`;
      }
    });

    // Render SVG Line and Points
    const svgWidth = 900;
    const svgHeight = 280;
    const padding = { top: 40, right: 40, bottom: 40, left: 40 };

    const width = svgWidth - padding.left - padding.right;
    const height = svgHeight - padding.top - padding.bottom;

    const points = metricData.points;
    const benchmarkValues = metricData.benchmark;

    // Calculate Y Scale
    const allValues = points.map(p => p.val).concat(benchmarkValues);
    const minVal = Math.min(...allValues) * 0.88;
    const maxVal = Math.max(...allValues) * 1.12;

    function getX(index, total) {
      if (total <= 1) return padding.left + width / 2;
      return padding.left + (index / (total - 1)) * width;
    }

    function getY(value) {
      const normalized = (value - minVal) / (maxVal - minVal);
      return padding.top + height - (normalized * height);
    }

    // Build Smooth Bezier Path for Main Data
    const coords = points.map((p, idx) => ({
      x: getX(idx, points.length),
      y: getY(p.val)
    }));

    let mainPathString = '';
    let areaPathString = '';

    if (coords.length > 0) {
      mainPathString = `M ${coords[0].x} ${coords[0].y}`;
      for (let i = 0; i < coords.length - 1; i++) {
        const current = coords[i];
        const next = coords[i + 1];
        const controlX = (current.x + next.x) / 2;
        mainPathString += ` C ${controlX} ${current.y}, ${controlX} ${next.y}, ${next.x} ${next.y}`;
      }

      // Area path closure
      const lastX = coords[coords.length - 1].x;
      const firstX = coords[0].x;
      const bottomY = padding.top + height;
      areaPathString = `${mainPathString} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
    }

    // Build Benchmark Path
    let benchPathString = '';
    benchmarkValues.forEach((bVal, idx) => {
      const bx = getX(idx, benchmarkValues.length);
      const by = getY(bVal);
      if (idx === 0) {
        benchPathString += `M ${bx} ${by}`;
      } else {
        benchPathString += ` L ${bx} ${by}`;
      }
    });

    // Update DOM Paths
    const mainPathEl = document.getElementById('chart-path-main');
    const areaPathEl = document.getElementById('chart-path-area');
    const benchPathEl = document.getElementById('chart-path-benchmark');
    const pointsGroup = document.getElementById('chart-points-group');
    const tooltip = document.getElementById('chart-tooltip');
    const tooltipDate = document.getElementById('tooltip-date');
    const tooltipVal = document.getElementById('tooltip-val');
    const xLabelsContainer = document.getElementById('chart-x-labels');

    if (mainPathEl) mainPathEl.setAttribute('d', mainPathString);
    if (areaPathEl) areaPathEl.setAttribute('d', areaPathString);
    if (benchPathEl) benchPathEl.setAttribute('d', benchPathString);

    // Update X-Axis labels
    if (xLabelsContainer) {
      xLabelsContainer.innerHTML = '';
      points.forEach(p => {
        const span = document.createElement('span');
        span.textContent = p.label;
        xLabelsContainer.appendChild(span);
      });
    }

    // Render interactive circles
    if (pointsGroup) {
      pointsGroup.innerHTML = '';
      coords.forEach((coord, idx) => {
        const pointData = points[idx];
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', coord.x);
        circle.setAttribute('cy', coord.y);
        circle.setAttribute('r', '4.5');
        circle.setAttribute('class', 'chart-point');

        // Tooltip Interaction
        circle.addEventListener('mouseenter', (e) => {
          if (tooltip && tooltipDate && tooltipVal) {
            tooltipDate.textContent = pointData.label;
            tooltipVal.textContent = pointData.formatted;

            const svgRect = pointsGroup.ownerSVGElement.getBoundingClientRect();
            const relX = (coord.x / svgWidth) * svgRect.width;
            const relY = (coord.y / svgHeight) * svgRect.height;

            tooltip.style.left = `${relX}px`;
            tooltip.style.top = `${relY}px`;
            tooltip.classList.add('is-visible');
          }
        });

        circle.addEventListener('mouseleave', () => {
          if (tooltip) tooltip.classList.remove('is-visible');
        });

        pointsGroup.appendChild(circle);
      });
    }
  }

  function initDashboardControls() {
    // Metric Selector Cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach(card => {
      card.addEventListener('click', () => {
        const metric = card.getAttribute('data-metric');
        if (!metric || metric === appState.selectedMetric) return;

        metricCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        appState.selectedMetric = metric;
        renderChart();
      });
    });

    // Timeframe selector buttons (7D, 30D, 90D)
    const timeBtns = document.querySelectorAll('.time-btn');
    timeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const period = btn.getAttribute('data-period');
        if (!period || period === appState.selectedPeriod) return;

        timeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        appState.selectedPeriod = period;
        renderChart();
      });
    });
  }

  /* ==========================================================================
     5. SOLUTIONS TAB SYSTEM
     ========================================================================== */

  function initSolutionsTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabTarget = btn.getAttribute('data-tab');
        if (!tabTarget) return;

        // Set Tab Buttons
        tabBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        // Set Tab Panes
        tabPanes.forEach(pane => {
          pane.classList.remove('active');
        });

        const activePane = document.getElementById(`tab-${tabTarget}-content`);
        if (activePane) {
          activePane.classList.add('active');
        }
      });
    });
  }

  /* ==========================================================================
     6. PRICING TOGGLE & NUMBER ANIMATION
     ========================================================================== */

  function initPricingToggle() {
    const toggleBtn = document.getElementById('billing-toggle');
    const starterPrice = document.getElementById('price-starter');
    const growthPrice = document.getElementById('price-growth');
    const starterPeriod = document.getElementById('period-starter');
    const growthPeriod = document.getElementById('period-growth');

    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      appState.billingAnnual = !appState.billingAnnual;
      toggleBtn.classList.toggle('is-annual', appState.billingAnnual);
      toggleBtn.setAttribute('aria-checked', appState.billingAnnual.toString());

      if (appState.billingAnnual) {
        if (starterPrice) animateNumber(starterPrice, 29, 23);
        if (growthPrice) animateNumber(growthPrice, 79, 63);
        if (starterPeriod) starterPeriod.textContent = '/ mo, billed annually';
        if (growthPeriod) growthPeriod.textContent = '/ mo, billed annually';
        showToast('Applied 20% annual discount pricing');
      } else {
        if (starterPrice) animateNumber(starterPrice, 23, 29);
        if (growthPrice) animateNumber(growthPrice, 63, 79);
        if (starterPeriod) starterPeriod.textContent = '/ month';
        if (growthPeriod) growthPeriod.textContent = '/ month';
        showToast('Switched to standard monthly billing');
      }
    });

    // Plan Action Buttons
    const planButtons = document.querySelectorAll('.plan-btn');
    planButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const planName = btn.getAttribute('data-plan') || 'Custom';
        if (planName === 'Scale') {
          openAuthModal('Contact Enterprise Sales', 'Let us tailor a custom data lake configuration for your scale.');
        } else {
          showToast(`Initialising ${planName} Plan setup...`);
          openAuthModal(`Start ${planName} 14-day Trial`, 'No credit card required. Instant sandbox provisioned.');
        }
      });
    });
  }

  function animateNumber(element, startVal, endVal) {
    const duration = 250;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.round(startVal + (endVal - startVal) * progress);
      element.textContent = current.toString();

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  /* ==========================================================================
     7. FAQ ACCORDION
     ========================================================================== */

  function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');

    triggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const targetPanel = document.getElementById(panelId);

        // Close all other panels (one open at a time pattern)
        triggers.forEach(otherTrigger => {
          if (otherTrigger !== trigger) {
            otherTrigger.setAttribute('aria-expanded', 'false');
            const otherPanelId = otherTrigger.getAttribute('aria-controls');
            const otherPanel = document.getElementById(otherPanelId);
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        // Toggle current
        if (isExpanded) {
          trigger.setAttribute('aria-expanded', 'false');
          if (targetPanel) targetPanel.hidden = true;
        } else {
          trigger.setAttribute('aria-expanded', 'true');
          if (targetPanel) targetPanel.hidden = false;
        }
      });
    });
  }

  /* ==========================================================================
     8. AUTH MODAL & CTA INTERACTIONS
     ========================================================================== */

  const authModal = document.getElementById('auth-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalClose = document.getElementById('modal-close-btn');
  const modalForm = document.getElementById('modal-auth-form');

  function openAuthModal(title = 'Log in to Workspace', subtitle = 'VANTA AUTH GATEWAY') {
    if (!authModal) return;
    if (modalTitle) modalTitle.textContent = title;
    if (modalSubtitle) modalSubtitle.textContent = subtitle;

    authModal.classList.add('is-active');
    authModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const firstInput = authModal.querySelector('input');
    if (firstInput) firstInput.focus();
  }

  function closeAuthModal() {
    if (!authModal) return;
    authModal.classList.remove('is-active');
    authModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initModalAndForms() {
    if (modalClose) {
      modalClose.addEventListener('click', closeAuthModal);
    }

    if (authModal) {
      authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
          closeAuthModal();
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && authModal && authModal.classList.contains('is-active')) {
        closeAuthModal();
      }
    });

    if (modalForm) {
      modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('modal-email');
        const val = emailInput ? emailInput.value : '';
        closeAuthModal();
        showToast(`Access link dispatched to ${val || 'user'}`);
        if (modalForm) modalForm.reset();
      });
    }

    // Hero buttons
    const heroStartBtn = document.getElementById('hero-start-btn');
    const headerCtaBtn = document.getElementById('header-cta-btn');
    const openLoginBtn = document.getElementById('open-login-btn');
    const mobileLoginBtn = document.getElementById('mobile-login-btn');
    const mobileCtaBtn = document.getElementById('mobile-cta-btn');

    if (heroStartBtn) {
      heroStartBtn.addEventListener('click', () => {
        openAuthModal('Start 14-Day Free Trial', 'FULL ENTERPRISE CAPABILITIES UNLOCKED');
      });
    }

    if (headerCtaBtn) {
      headerCtaBtn.addEventListener('click', () => {
        openAuthModal('Create Workspace', 'START FREE 14-DAY TRIAL');
      });
    }

    if (openLoginBtn) {
      openLoginBtn.addEventListener('click', () => {
        openAuthModal('Log in to Workspace', 'WORKSPACE SSO / TOKEN');
      });
    }

    if (mobileLoginBtn) {
      mobileLoginBtn.addEventListener('click', () => {
        openAuthModal('Log in to Workspace', 'WORKSPACE SSO');
      });
    }

    if (mobileCtaBtn) {
      mobileCtaBtn.addEventListener('click', () => {
        openAuthModal('Start 14-Day Free Trial', 'NEW WORKSPACE REGISTRATION');
      });
    }

    // Final CTA Email Form
    const finalForm = document.getElementById('final-cta-form');
    const emailInput = document.getElementById('cta-email-input');
    const feedback = document.getElementById('cta-feedback');

    if (finalForm && emailInput && feedback) {
      finalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();

        if (!email || !email.includes('@') || !email.includes('.')) {
          feedback.textContent = 'Please provide a valid business email.';
          feedback.className = 'form-feedback error';
          return;
        }

        feedback.textContent = 'Account provisioned. Check your inbox to activate your workspace.';
        feedback.className = 'form-feedback success';
        showToast(`Verification dispatched to ${email}`);
        emailInput.value = '';

        setTimeout(() => {
          feedback.textContent = '';
        }, 6000);
      });
    }
  }

  /* ==========================================================================
     9. INITIALIZATION
     ========================================================================== */

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initDashboardControls();
    renderChart();
    initSolutionsTabs();
    initPricingToggle();
    initFaqAccordion();
    initModalAndForms();

    // Re-render chart on resize for responsive SVG mapping
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        renderChart();
      }, 100);
    });
  });

})();