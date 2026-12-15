'use strict';


// =====================================================
// GLOBAL STATE
// =====================================================

const $ = id => document.getElementById(id);

let generation = 0;

let currentQuery = '';


// =====================================================
// DOM UTILITIES
// =====================================================

function node(tag, text, className) {

    const element = document.createElement(tag);

    if (text !== undefined && text !== null) {

        element.textContent = text;

    }

    if (className) {

        element.className = className;

    }

    return element;

}


function button(text, callback, className = 'primary-button') {

    const element = node('button', text, className);

    element.type = 'button';

    element.addEventListener('click', callback);

    return element;

}


function scrollToSection(element) {

    element.scrollIntoView({

        behavior: 'smooth',

        block: 'start'

    });

}


// =====================================================
// API COMMUNICATION
// =====================================================

async function api(path, options = {}) {

    const response = await fetch(path, options);

    let data;

    try {

        data = await response.json();

    } catch {

        throw new Error('The server returned an invalid response.');

    }

    if (!response.ok) {

        throw new Error(data.error || 'Request failed.');

    }

    return data;

}


// =====================================================
// STATUS MESSAGE
// =====================================================

function message(text = '', loading = false) {

    const target = $('message');

    target.replaceChildren();

    if (!text) {

        return;

    }

    if (loading) {

        target.append(

            node('div', undefined, 'spinner')

        );

    }

    target.append(

        node('span', text)

    );

}


// =====================================================
// OFFICIAL APPLICATION ICON
// =====================================================

function appIcon(app, large = false) {

    const wrapper = node(

        'div',

        undefined,

        large

            ? 'app-icon-wrapper large-icon'

            : 'app-icon-wrapper'

    );

    const fallback = node(

        'div',

        (app.title || 'A').charAt(0).toUpperCase(),

        'icon-fallback'

    );

    wrapper.append(fallback);

    if (!app.icon) {

        return wrapper;

    }

    let url;

    try {

        url = new URL(app.icon);

        if (url.protocol !== 'https:') {

            return wrapper;

        }

    } catch {

        return wrapper;

    }

    const image = document.createElement('img');

    image.className = 'app-icon';

    image.alt = `${app.title || 'Application'} icon`;

    image.loading = 'lazy';

    image.referrerPolicy = 'no-referrer';

    image.onload = () => {

        fallback.remove();

    };

    image.onerror = () => {

        image.remove();

    };

    image.src = url.href;

    wrapper.append(image);

    return wrapper;

}


// =====================================================
// GOOGLE PLAY LINK
// =====================================================

function playLink(app, label = 'Google Play') {

    const link = node(

        'a',

        label + ' ↗',

        'secondary-button'

    );

    link.href =

        'https://play.google.com/store/apps/details?id='

        + encodeURIComponent(app.id);

    link.target = '_blank';

    link.rel = 'noopener noreferrer';

    return link;

}


// =====================================================
// APP METADATA
// =====================================================

function metadata(app) {

    const container = node(

        'div',

        undefined,

        'app-metadata'

    );

    if (

        app.score !== null &&

        app.score !== undefined &&

        app.score !== ''

    ) {

        const rating = Number(app.score);

        if (Number.isFinite(rating)) {

            container.append(

                node(

                    'span',

                    '★ ' + rating.toFixed(1),

                    'metadata-chip rating'

                )

            );

        }

    }

    if (app.installs && app.installs !== 'Unknown') {

        container.append(

            node(

                'span',

                '↓ ' + app.installs,

                'metadata-chip'

            )

        );

    }

    if (app.category) {

        container.append(

            node(

                'span',

                app.category,

                'metadata-chip'

            )

        );

    }

    if (app.version && app.version !== 'Unknown') {

        container.append(

            node(

                'span',

                'Version ' + app.version,

                'metadata-chip'

            )

        );

    }

    return container;

}


// =====================================================
// SECTION HEADING
// =====================================================

function sectionHeading(kicker, title, count) {

    const heading = node(

        'div',

        undefined,

        'section-heading'

    );

    const text = node('div');

    text.append(

        node('div', kicker, 'section-kicker'),

        node('h2', title)

    );

    heading.append(text);

    if (count !== undefined) {

        heading.append(

            node(

                'span',

                count + ' applications',

                'result-count'

            )

        );

    }

    return heading;

}


// =====================================================
// LOADING SKELETON
// =====================================================

function skeleton(target, count = 4) {

    target.replaceChildren();

    const grid = node('div', undefined, 'app-grid');

    for (let i = 0; i < count; i++) {

        grid.append(

            node('div', undefined, 'skeleton-card')

        );

    }

    target.append(grid);

}


// =====================================================
// APPLICATION CARDS
// =====================================================

function renderCards(target, apps, alternatives = false) {

    target.replaceChildren();

    const items = Array.isArray(apps) ? apps : [];

    target.append(

        sectionHeading(

            alternatives

                ? 'GROQ AI INTELLIGENCE'

                : 'GOOGLE PLAY DISCOVERY',

            alternatives

                ? 'Recommended alternatives'

                : 'Search results',

            items.length

        )

    );

    if (alternatives) {

        target.append(

            node(

                'p',

                'AI-selected functional alternatives. These applications are not verified to be safer. Analyse their permissions before installation.',

                'notice'

            )

        );

    }

    if (!items.length) {

        target.append(

            node(

                'div',

                'No matching applications found.',

                'empty-state'

            )

        );

        return;

    }

    const grid = node('div', undefined, 'app-grid');

    items.forEach((app, index) => {

        const card = node(

            'article',

            undefined,

            'app-card'

        );

        card.style.animationDelay =

            `${Math.min(index * 45, 300)}ms`;

        const top = node(

            'div',

            undefined,

            'app-card-top'

        );

        const information = node(

            'div',

            undefined,

            'app-information'

        );

        information.append(

            node(

                'h3',

                app.title || 'Unknown application',

                'app-title'

            ),

            node(

                'p',

                app.developer || 'Unknown developer',

                'developer'

            ),

            node(

                'p',

                app.id,

                'package-id'

            )

        );

        top.append(

            appIcon(app),

            information

        );

        card.append(

            top,

            metadata(app)

        );

        if (app.reason) {

            card.append(

                node(

                    'p',

                    '✦ ' + app.reason,

                    'recommendation-reason'

                )

            );

        }

        const actions = node(

            'div',

            undefined,

            'card-actions'

        );

        actions.append(

            button(

                'Analyse permissions ↗',

                () => showReport(app.id)

            ),

            button('View report', () => showReport(app.id), 'secondary-button')

        );

        card.append(actions);

        grid.append(card);

    });

    target.append(grid);

}


// =====================================================
// SEARCH APPLICATIONS
// =====================================================

async function searchApps(query) {

    const cleaned = query.trim();

    if (cleaned.length < 2) {

        message('Enter at least two characters.');

        return;

    }

    const token = ++generation;

    currentQuery = cleaned;

    $('query').value = cleaned;

    $('report').replaceChildren();

    $('alternatives').replaceChildren();

    message('Searching Google Play applications...', true);

    skeleton($('results'));

    const submit = $('search').querySelector(

        'button[type="submit"]'

    );

    submit.disabled = true;

    try {

        const data = await api(

            '/api/search?q='

            + encodeURIComponent(cleaned)

        );

        if (token !== generation) {

            return;

        }

        message();

        renderCards(

            $('results'),

            data.results

        );

        scrollToSection($('results'));

    } catch (error) {

        if (token !== generation) {

            return;

        }

        $('results').replaceChildren();

        message(error.message);

    } finally {

        if (token === generation) {

            submit.disabled = false;

        }

    }

}


// =====================================================
// SEARCH EVENTS
// =====================================================

$('search').addEventListener('submit', event => {

    event.preventDefault();

    searchApps($('query').value);

});


document.querySelectorAll('.quick-search').forEach(element => {

    element.addEventListener('click', () => {

        searchApps(element.dataset.query);

    });

});


// =====================================================
// REPORT STATISTICS
// =====================================================

function permissionCounts(permissions) {

    return {

        total: permissions.length,

        review: permissions.filter(

            p => p.status === 'Review'

        ).length,

        sensitive: permissions.filter(

            p => p.status === 'Sensitive'

        ).length,

        uncertain: permissions.filter(p => p.status === 'Uncertain').length,
        informational: permissions.filter(

            p => p.status === 'Informational'

        ).length

    };

}


function renderStatistics(counts, unavailable) {

    const grid = node(

        'div',

        undefined,

        'stats-grid'

    );

    const statistics = [

        ['Listed permissions', counts.total, 'total'],

        ['Review required', counts.review, 'review'],

        ['Sensitive access', counts.sensitive, 'sensitive'],

        ['Informational', counts.informational, 'informational'], ['Uncertain', counts.uncertain, 'uncertain']

    ];

    for (const [label, value, type] of statistics) {

        const card = node(

            'div',

            undefined,

            'stat-card ' + type

        );

        card.append(

            node('span', label),

            node('strong', unavailable ? '—' : value)

        );

        grid.append(card);

    }

    return grid;

}


// =====================================================
// PERMISSION DISTRIBUTION CHART
// =====================================================

function renderDistribution(counts) {

    const container = node(

        'div',

        undefined,

        'distribution'

    );

    container.append(

        node('h3', 'Permission distribution')

    );

    const bar = node(

        'div',

        undefined,

        'distribution-bar'

    );

    const legend = node(

        'div',

        undefined,

        'distribution-legend'

    );

    const categories = [

        ['Review', counts.review, 'review'],

        ['Sensitive', counts.sensitive, 'sensitive'],

        ['Informational', counts.informational, 'informational'], ['Uncertain', counts.uncertain, 'uncertain']

    ];

    for (const [label, value, type] of categories) {

        const percent = counts.total

            ? value / counts.total * 100

            : 0;

        const segment = node(

            'div',

            undefined,

            'distribution-segment segment-' + type

        );

        segment.style.width = percent + '%';

        segment.title = `${label}: ${value}`;

        bar.append(segment);

        const item = node(

            'div',

            undefined,

            'legend-item'

        );

        item.append(

            node(

                'span',

                undefined,

                'legend-dot segment-' + type

            ),

            node(

                'span',

                `${label}: ${value} (${Math.round(percent)}%)`

            )

        );

        legend.append(item);

    }

    container.append(bar, legend);

    return container;

}


// =====================================================
// PERMISSION CARD
// =====================================================

function permissionCard(permission) {

    const allowedStatuses = [

        'Review',

        'Sensitive',

        'Informational', 'Uncertain'

    ];

    const status = allowedStatuses.includes(permission.status)

        ? permission.status

        : 'Informational';

    const type = status.toLowerCase();

    const card = node(

        'article',

        undefined,

        'permission-card ' + type

    );

    const top = node(

        'div',

        undefined,

        'permission-top'

    );

    const title = node('div');

    title.append(

        node('h3', permission.label),

        node(

            'div',

            permission.group,

            'permission-group'

        )

    );

    const symbols = {

        review: '⚑',

        sensitive: '◇',

        informational: '✓', uncertain: '?' 

    };

    const badge = node(

        'span',

        symbols[type] + ' ' + status,

        'badge ' + type

    );

    top.append(title, badge);

    card.append(

        top,

        node('p', permission.explanation),

        node(

            'p',

            permission.reason,

            'permission-reason'

        )

    );

    return card;

}


// =====================================================
// PERMISSION FILTERS
// =====================================================

function renderPermissionList(target, permissions) {

    const toolbar = node(

        'div',

        undefined,

        'permission-toolbar'

    );

    toolbar.append(

        node('h2', 'Permission analysis')

    );

    const filters = node(

        'div',

        undefined,

        'filter-group'

    );

    const list = node('div');

    const filterNames = [

        'All',

        'Review',

        'Sensitive',

        'Informational', 'Uncertain'

    ];

    const priority = {

        Review: 0,

        Sensitive: 1,

        Informational: 2

    };

    const sorted = [...permissions].sort(

        (a, b) =>

            (priority[a.status] ?? 3)

            - (priority[b.status] ?? 3)

    );

    function applyFilter(filter) {

        list.replaceChildren();

        const filtered = filter === 'All'

            ? sorted

            : sorted.filter(

                p => p.status === filter

            );

        if (!filtered.length) {

            list.append(

                node(

                    'div',

                    'No permissions in this category.',

                    'empty-state'

                )

            );

            return;

        }

        for (const permission of filtered) {

            list.append(

                permissionCard(permission)

            );

        }

    }

    for (const name of filterNames) {

        const filterButton = button(

            name,

            () => {

                filters.querySelectorAll('button').forEach(b => {

                    b.classList.remove('active');

                });

                filterButton.classList.add('active');

                applyFilter(name);

            },

            name === 'All'

                ? 'filter-button active'

                : 'filter-button'

        );

        filters.append(filterButton);

    }

    toolbar.append(filters);

    target.append(toolbar, list);

    applyFilter('All');

}


// =====================================================
// REPORT HEADER
// =====================================================

function renderReportHeader(app) {

    const header = node(

        'div',

        undefined,

        'report-header'

    );

    header.append(

        node(

            'div',

            'APPLICATION INTELLIGENCE REPORT',

            'section-kicker'

        )

    );

    const row = node(

        'div',

        undefined,

        'report-app'

    );

    const information = node(

        'div',

        undefined,

        'app-information'

    );

    information.append(

        node('h2', app.title),

        node('p', app.developer, 'developer'),

        node('p', app.id, 'package-id'),

        metadata(app)

    );

    row.append(

        appIcon(app, true),

        information

    );

    header.append(row);

    if (app.description) {

        const description = node(

            'details',

            undefined,

            'description-box'

        );

        description.append(

            node('summary', 'View application description'),

            node(

                'p',

                app.description,

                'report-description'

            )

        );

        header.append(description);

    }

    return header;

}


// =====================================================
// AI RECOMMENDATION PANEL
// =====================================================

function renderAIPanel(app, token) {

    const panel = node(

        'div',

        undefined,

        'ai-panel'

    );

    const information = node('div');

    information.append(

        node(

            'div',

            '✦ GROQ AI POWERED',

            'ai-label'

        ),

        node(

            'h3',

            'Explore alternative applications'

        ),

        node(

            'p',

            'Discover functionally similar apps using AI. Review their permissions to make an informed decision.'

        )

    );

    const aiButton = button(

        '✦ Find alternative apps',

        () => findAlternatives(

            app,

            token,

            aiButton

        ),

        'ai-button'

    );

    panel.append(

        information,

        aiButton

    );

    return panel;

}


// =====================================================
// APPLICATION REPORT
// =====================================================

async function showReport(id) {

    const token = ++generation;

    const target = $('report');

    $('alternatives').replaceChildren();

    const submit = $('search').querySelector(

        'button[type="submit"]'

    );

    submit.disabled = false;

    target.replaceChildren();

    message('Retrieving application permissions...', true);

    skeleton(target, 2);

    scrollToSection(target);

    try {

        const app = await api('/api/report?id=' + encodeURIComponent(id));
        if (window.confirm('Send public app metadata and permissions to Groq for contextual analysis?')) {
            try { Object.assign(app, await api('/api/context', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,consent:true})})); } catch(e) { app.context_source='Context unavailable; baseline rules only'; }
        }

        if (token !== generation) {

            return;

        }

        message();

        target.replaceChildren();

        const permissions = Array.isArray(app.permissions)

            ? app.permissions

            : [];

        const counts = permissionCounts(permissions);

        target.append(

            renderReportHeader(app),
            node('p', app.context_source || 'Baseline rule assessment', 'notice'),

            renderStatistics(counts, Boolean(app.error))

        );

        if (app.error) {

            target.append(

                node(

                    'p',

                    app.error,

                    'notice'

                )

            );

        } else if (permissions.length) {

            target.append(

                renderDistribution(counts)

            );

        }

        target.append(

            node(

                'p',

                'Assessment source: Google Play permission listings. Sensitive permissions are not proof of malware, and review flags indicate capabilities that may require further investigation.',

                'notice'

            )

        );

        if (permissions.length) {

            renderPermissionList(

                target,

                permissions

            );

        }

        target.append(

            renderAIPanel(app, token)

        );

        const actions = node(

            'div',

            undefined,

            'report-actions'

        );

        actions.append(

            button('Proceed to Google Play', () => intervene(app, token)),

            button(

                '↑ Back to search results',

                () => scrollToSection($('results')),

                'secondary-button'

            )

        );

        target.append(actions);

        scrollToSection(target);

    } catch (error) {

        if (token !== generation) {

            return;

        }

        target.replaceChildren();

        message(error.message);

    }

}


// =====================================================
// GROQ AI ALTERNATIVES
// =====================================================

async function findAlternatives(app, token, aiButton) {

    if (token !== generation) {

        return;

    }

    const consent = window.confirm(

        'CheckMyApp will send public application metadata to Groq AI to identify functionally similar applications. Continue?'

    );

    if (!consent) {

        return;

    }

    const target = $('alternatives');

    aiButton.disabled = true;

    aiButton.textContent = '✦ Analysing alternatives...';

    skeleton(target, 2);

    scrollToSection(target);

    try {

        const data = await api(

            '/api/alternatives',

            {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify({

                    id: app.id,

                    query: currentQuery || app.title,

                    consent: true

                })

            }

        );

        if (token !== generation) {

            return;

        }

        renderCards(

            target,

            data.results,

            true

        );
        target.append(button('Compare listed permissions', () => compareApps(app, data.results, token))); 

        scrollToSection(target);

    } catch (error) {

        if (token !== generation) {

            return;

        }

        target.replaceChildren(

            node(

                'p',

                error.message,

                'notice'

            )

        );

    } finally {

        aiButton.disabled = false;

        aiButton.textContent = '✦ Find alternative apps';

    }

}

async function intervene(app, token) {
    const flagged=(app.permissions||[]).filter(p=>p.status==='Review');
    if (!flagged.length) { window.location.href=playLink(app).href; return; }
    const dialog=node('dialog',null,'intervention');
    dialog.append(node('h2','Privacy warning'),node('p','These listed permissions have no clear justification in this assessment. This is not proof of malicious behaviour.'));
    flagged.forEach(p=>dialog.append(node('p',p.label+': '+p.reason)));
    const label=node('label'); const consent=node('input'); consent.type='checkbox'; label.append(consent,document.createTextNode(' Allow anonymous recording of my choice (optional)')); dialog.append(label);
    for(const [choice,text] of [['continue','Continue to Google Play'],['alternatives','Explore alternatives'],['review','Review permissions']]) {
        dialog.append(button(text,async()=>{dialog.close();dialog.remove(); if(consent.checked){try{await api('/api/decision',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({choice,consent:true})});}catch(e){message('Choice could not be recorded.');}} if(choice==='continue')window.location.href=playLink(app).href; else if(choice==='alternatives'){const b=document.querySelector('.ai-button');if(b)b.click();}else scrollToSection($('report'));},'secondary-button'));
    }
    document.body.append(dialog);dialog.showModal();dialog.addEventListener('cancel',()=>dialog.remove());
}
async function compareApps(app, items, token){
    const target=$('alternatives'); const panel=node('div',null,'distribution'); target.append(panel);panel.append(node('p','Retrieving and assessing alternative permissions…'));
    try{const d=await api('/api/compare',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:[app.id,...items.slice(0,3).map(x=>x.id)],consent:true})});if(token!==generation)return;panel.replaceChildren(node('h2','Permission comparison'));const table=node('table');const head=node('tr');['Application','Listed','Review','Sensitive','Uncertain','Assessment'].forEach(x=>head.append(node('th',x)));table.append(head);d.results.forEach(r=>{const row=node('tr');[r.title,r.error?'—':r.summary.total,r.error?'—':r.summary.review,r.error?'—':r.summary.sensitive,r.error?'—':(r.summary.uncertain??'—'),r.error||r.context_source].forEach(x=>row.append(node('td',x)));table.append(row);});panel.append(table,node('p',d.preferred?'Lowest flagged count among eligible alternatives: '+d.preferred+'. Not a safety guarantee.':'No sufficiently assessed alternative to rank.'));}catch(e){panel.replaceChildren(node('p',e.message));}
}
async function showAnalytics(){const panel=$('analytics');try{const d=await api('/api/analytics');panel.replaceChildren(node('h2','Behavioural evaluation'),node('p',`Consented warning responses: ${d.total}`));for(const [k,label] of [['continue','Continued'],['alternatives','Explored alternatives'],['review','Reviewed permissions']]){const n=d.counts[k]||0;panel.append(node('p',`${label}: ${n} (${d.total?Math.round(n/d.total*100):0}%)`));}panel.append(node('p','Counts represent recorded choices, not verified installations or unique participants.'));}catch(e){panel.textContent=e.message;}}
