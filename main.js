// ==UserScript==
// @name         NUS LibProxy Auto Redirect
// @namespace    http://tampermonkey.net/
// @version      2.0
// @description  自动将学术网站链接重定向至NUS代理（支持更多数据库）
// @author       You
// @match        *://*.sciencedirect.com/*
// @match        *://*.nature.com/*
// @match        *://*.ieeexplore.ieee.org/*
// @match        *://*.springer.com/*
// @match        *://*.wiley.com/*
// @match        *://*.tandfonline.com/*
// @match        *://*.sagepub.com/*
// @match        *://*.jstor.org/*
// @match        *://*.acm.org/*
// @match        *://*.scopus.com/*
// @match        *://*.webofknowledge.com/*
// @match        *://*.engineeringvillage.com/*
// @match        *://*.cochranelibrary.com/*
// @match        *://*.embase.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';
    let url = new URL(window.location.href);
    let hostname = url.hostname;
    let newHostname = null;

    // 数据库域名到代理域名的映射（按照 NUS EZproxy 的 hostname 改写规则）
    const proxyDomains = {
        'sciencedirect.com': 'www-sciencedirect-com.libproxy1.nus.edu.sg',
        'nature.com': 'www-nature-com.libproxy1.nus.edu.sg',
        'ieeexplore.ieee.org': 'ieeexplore-ieee-org.libproxy1.nus.edu.sg',
        'springer.com': 'link-springer-com.libproxy1.nus.edu.sg',      // 注意：原始 hostname 常见为 link.springer.com
        'wiley.com': 'onlinelibrary-wiley-com.libproxy1.nus.edu.sg',
        'tandfonline.com': 'www-tandfonline-com.libproxy1.nus.edu.sg',
        'sagepub.com': 'journals-sagepub-com.libproxy1.nus.edu.sg',
        'jstor.org': 'www-jstor-org.libproxy1.nus.edu.sg',
        'acm.org': 'dl-acm-org.libproxy1.nus.edu.sg',
        'scopus.com': 'www-scopus-com.libproxy1.nus.edu.sg',
        'webofknowledge.com': 'webofknowledge-com.libproxy1.nus.edu.sg',
        'engineeringvillage.com': 'www-engineeringvillage-com.libproxy1.nus.edu.sg',
        'cochranelibrary.com': 'www-cochranelibrary-com.libproxy1.nus.edu.sg',
        'embase.com': 'www-embase-com.libproxy1.nus.edu.sg'
    };

    for (let [originalDomain, proxyDomain] of Object.entries(proxyDomains)) {
        if (hostname.includes(originalDomain)) {
            newHostname = proxyDomain;
            break;
        }
    }

    // 如果找到了代理域名，且当前域名不是代理域名（避免无限循环）
    if (newHostname && hostname !== newHostname) {
        url.hostname = newHostname;
        window.location.replace(url.href);
    }
})();
