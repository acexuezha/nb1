// 安全检查：确保只在浏览器环境中执行
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    // 等待DOM完全加载
    document.addEventListener('DOMContentLoaded', function() {
        // ==================== 移动端菜单切换 ====================
        window.toggleMenu = function() {
            const menu = document.getElementById('navMenu');
            if (menu) {
                menu.classList.toggle('open');
            }
        };

        // 点击导航链接后关闭移动端菜单
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                const menu = document.getElementById('navMenu');
                if (menu) {
                    menu.classList.remove('open');
                }
            });
        });

        // ==================== 回到顶部按钮功能 ====================
        window.scrollToTop = function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        const backTop = document.getElementById('backTop');
        if (backTop) {
            window.addEventListener('scroll', () => {
                backTop.style.display = window.scrollY > 400 ? 'flex' : 'none';
            });
        }

        // ==================== 页面锚点滚动 ====================
        if (window.location.hash) {
            setTimeout(() => {
                const id = window.location.hash.substring(1);
                const el = document.getElementById(id);
                if (el) {
                    const offset = 100;
                    const top = el.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            }, 200);
        }

        // ==================== FAQ 手风琴切换 ====================
        window.toggleFaq = function(el) {
            const answer = el.nextElementSibling;
            const arrow = el.querySelector('.arrow');
            if (!answer || !arrow) return;
            
            const isOpen = answer.classList.contains('open');

            // 关闭所有 FAQ
            document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
            document.querySelectorAll('.faq-question .arrow').forEach(a => a.textContent = '▼');

            if (!isOpen) {
                answer.classList.add('open');
                arrow.textContent = '▲';
            }
        };

        // ==================== 弹窗通用功能 ====================
        function closeModal(modal) {
            if (modal) {
                modal.classList.remove('active');
            }
        }

        // 卡片点击打开弹窗
        const cards = document.querySelectorAll('.card[data-modal]');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const modalId = card.getAttribute('data-modal');
                const modal = document.getElementById('modal-' + modalId);
                if (modal) {
                    modal.classList.add('active');
                }
            });
        });

        // 弹窗关闭按钮
        const closeBtns = document.querySelectorAll('.modal-close');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                closeModal(btn.closest('.modal'));
            });
        });

        // 点击弹窗背景关闭
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeModal(modal);
                }
            });
        });

        // ESC键关闭弹窗
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                modals.forEach(modal => {
                    if (modal.classList.contains('active')) {
                        closeModal(modal);
                    }
                });
            }
        });

        // ==================== 日历功能 (pro4.html) ====================
        const events = {
            '2025-09-01': '新学期开学，老生报到注册',
            '2025-09-02': '正式上课',
            '2025-09-10': '教师节',
            '2025-09-15': '新生报到',
            '2025-09-17': '新生开学典礼暨军训动员大会',
            '2025-09-30': '新生军训结束',
            '2025-10-01': '国庆节放假（10.1-10.7）',
            '2025-10-08': '国庆节后上课',
            '2025-11-10': '期中教学检查周',
            '2025-12-20': '全国大学英语四六级考试',
            '2026-01-01': '元旦放假',
            '2026-01-10': '期末停课复习',
            '2026-01-15': '期末考试开始',
            '2026-01-22': '期末考试结束，寒假开始',
            '2026-02-16': '新学期开学，学生报到',
            '2026-02-17': '正式上课',
            '2026-04-04': '清明节放假',
            '2026-05-01': '劳动节放假',
            '2026-05-10': '春季运动会',
            '2026-06-10': '毕业典礼',
            '2026-06-20': '全国大学英语四六级考试',
            '2026-07-05': '期末考试开始',
            '2026-07-12': '期末考试结束，暑假开始'
        };

        let currentDate = new Date(2025, 8, 1); // 2025年9月

        const prevBtn = document.getElementById('prevMonth');
        const nextBtn = document.getElementById('nextMonth');
        const monthTitle = document.getElementById('currentMonth');
        const calendarBody = document.getElementById('calendarBody');

        function renderCalendar() {
            if (!calendarBody) return;

            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            const firstDay = new Date(year, month, 1).getDay();
            const lastDate = new Date(year, month + 1, 0).getDate();

            if (monthTitle) {
                monthTitle.textContent = `${year}年 ${month + 1}月`;
            }

            let html = '';
            let dayCount = 1;
            for (let i = 0; i < 42; i++) {
                if (i % 7 === 0) html += '<tr>';
                if (i < firstDay || dayCount > lastDate) {
                    html += '<td class="other-month"></td>';
                } else {
                    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayCount).padStart(2, '0')}`;
                    const hasEvent = events[dateStr] !== undefined;
                    let classes = hasEvent ? ' has-event' : '';
                    const today = new Date();
                    if (year === today.getFullYear() && month === today.getMonth() && dayCount === today.getDate()) {
                        classes += ' today';
                    }
                    html += `<td class="${classes.trim()}" data-date="${dateStr}">${dayCount}</td>`;
                    dayCount++;
                }
                if (i % 7 === 6) html += '</tr>';
            }
            calendarBody.innerHTML = html;

            // 绑定日期点击事件
            document.querySelectorAll('td.has-event').forEach(td => {
                td.addEventListener('click', function() {
                    const dateStr = this.dataset.date;
                    const eventText = events[dateStr];
                    const modalDate = document.getElementById('modalDate');
                    const modalEvent = document.getElementById('modalEvent');
                    const eventModal = document.getElementById('eventModal');
                    if (modalDate && modalEvent && eventModal) {
                        modalDate.textContent = dateStr;
                        modalEvent.innerHTML = `<p><strong>${eventText}</strong></p>`;
                        eventModal.classList.add('active');
                    }
                });
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() - 1);
                renderCalendar();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() + 1);
                renderCalendar();
            });
        }

        // 初始渲染日历
        renderCalendar();
    });
}