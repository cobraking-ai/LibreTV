// 豆瓣热门推荐已禁用（安全加固：不再向 api.allorigins.win / movie.douban.com / 豆瓣图床发起任何请求）
// 保留同名空壳函数，避免 index.html 内联事件和其他脚本的调用报错

// 初始化豆瓣功能（已禁用，空实现）
function initDouban() {}

// 隐藏豆瓣推荐区域
function updateDoubanVisibility() {
    var doubanArea = document.getElementById('doubanArea');
    if (doubanArea) {
        doubanArea.classList.add('hidden');
    }
}

// 重置到首页（保留原行为：清空搜索区 + 隐藏豆瓣区）
function resetToHome() {
    if (typeof resetSearchArea === 'function') {
        resetSearchArea();
    }
    updateDoubanVisibility();
}

// 填充搜索框（保留，供其他模块调用）
function fillSearchInput(title) {
    if (!title) return;
    var input = document.getElementById('searchInput');
    if (input) {
        input.value = title;
        input.focus();
    }
}

// 填充搜索框并执行搜索（保留）
function fillAndSearch(title) {
    if (!title) return;
    var input = document.getElementById('searchInput');
    if (input) {
        input.value = title;
        if (typeof search === 'function') {
            search();
        }
    }
}

// 填充搜索框并执行搜索（豆瓣推荐卡片原来的入口，现等价于 fillAndSearch）
function fillAndSearchWithDouban(title) {
    fillAndSearch(title);
}

// 以下函数仅作空实现，防止外部调用报错
function renderRecommend() {}
function renderDoubanTags() {}
function renderDoubanMovieTvSwitch() {}
function setupDoubanRefreshBtn() {}
function fetchDoubanTags() {}
function showTagManageModal() {}
function addTag() {}
function deleteTag() {}
function resetTagsToDefault() {}
