/***********************************************************************************************************************

	chs.js – 简体中文

	Localization by: sister-Pa.

	Copyright © 2019–2021 Thomas Michael Edwards <thomasmedwards@gmail.com>. All rights reserved.
	Use of this source code is governed by a BSD 2-clause "Simplified" License, which may be found in the LICENSE file.

	For more information about the guidelines used to create this localization, see:
		http://www.motoslave.net/sugarcube/2/docs/#guide-localization

***********************************************************************************************************************/
/* global l10nStrings */
/* eslint-disable strict */

(function () {
	/*******************************************************************************
		常规设置
	*******************************************************************************/

	l10nStrings.textAbort = '中止';

	l10nStrings.textAborting = '终止';

	l10nStrings.textCancel = '删除';

	l10nStrings.textClear = '清除';

	l10nStrings.textClose = '关闭';

	l10nStrings.textDelete = '删除';

	l10nStrings.textExport = '导出';

	l10nStrings.textIdentity = '游戏';

	l10nStrings.textImport = '导入';

	l10nStrings.textLoad = '加载';

	l10nStrings.textOff = '关闭';

	l10nStrings.textOk = '好的';

	l10nStrings.textOn = '打开';

	l10nStrings.textSave = '保存';

	l10nStrings.textTurn = '转向';


	/*******************************************************************************
		报错
	*******************************************************************************/

	l10nStrings.errorNonexistentPassage = '片段 "{passage}" 并不存在';


	/*******************************************************************************
		警告
	*******************************************************************************/

	l10nStrings.warningNoStorage = '缺少所有可用的存储API。出错可能是因为禁用了第三方的cookie设置，这也会影响web存储或隐私浏览模式';

	l10nStrings.warningNoWebStorage = '缺少web存储API，因此这个{textIdentity}会以降级模式运行。您也许可以继续，但是某些部件可能无法正常工作。';

	l10nStrings.warningDegraded = '缺少支持这个{textIdentity}所需的一些功能，因此它会以降级模式运行。您也许可以继续，但是某些部件可能无法正常工作。';

	l10nStrings.warningNoSaves = '缺少支持保存所需的某些功能，因此这个会话已禁用保存。';


	/*******************************************************************************
		API: 保存
	*******************************************************************************/

	l10nStrings.saveErrorDisallowed = '目前不允许保存';

	l10nStrings.saveErrorDecodeFail = '无法解码保存，可能是由于损坏';

	l10nStrings.saveErrorDiskLoadFail = '无法从磁盘加载保存文件';

	l10nStrings.saveErrorIdMismatch = '从错误的{textIdentity}保存';

	l10nStrings.saveErrorInvalidData = '保存时缺少所需数据，可能是由于损坏造成的';

	l10nStrings.saveErrorNonexistent = '保存不存在';


	/*******************************************************************************
		基础 UI.
	*******************************************************************************/

	l10nStrings.uiBarLabelToggle = '切换侧边栏';

	l10nStrings.uiBarLabelBackward = '回溯 {textIdentity} 历史记录';

	l10nStrings.uiBarLabelForward = '在 {textIdentity} 历史记录中向前移动';

	// [已弃用]
	l10nStrings.uiBarLabelJumpto = '跳转到 {textIdentity} 历史记录中的特定点';


	/*******************************************************************************
		弹出框：警报
	*******************************************************************************/

	l10nStrings.alertTitle = '警告';


	/*******************************************************************************
		弹出框：重新开始
	*******************************************************************************/

	l10nStrings.restartTitle = '重新开始';

	l10nStrings.restartMesgPrompt = '所有未保存的进度都将丢失，你确定要重新开始吗？';


	/*******************************************************************************
		弹出框：保存
	*******************************************************************************/

	l10nStrings.continueTitle = '继续';

	l10nStrings.savesTitle = '存档';

	l10nStrings.savesHeaderBrowser = '在浏览器内';

	l10nStrings.savesHeaderDisk = '在磁盘上';

	l10nStrings.savesLabelBrowserClear = '清除所有浏览器保存的内容';

	l10nStrings.savesLabelBrowserExport = '将浏览器存档导出为捆绑包';

	l10nStrings.savesLabelBrowserImport = '从捆绑包中导入浏览器存档';

	l10nStrings.savesLabelDiskLoad = '从磁盘加载';

	l10nStrings.savesLabelDiskSave = '保存到磁盘';

	l10nStrings.savesTextBrowserAuto = '自动';

	l10nStrings.savesTextBrowserSlot = '存档槽';

	l10nStrings.savesTextNoDate = '未知';


	/*******************************************************************************
		弹出框：设置
	*******************************************************************************/

	l10nStrings.settingsTitle = '设置';

	l10nStrings.settingsTextReset = '重置为默认值';


	/*******************************************************************************
		调试：错误视图
	*******************************************************************************/

	l10nStrings.errorViewTitle = '错误';

	l10nStrings.errorViewLabelToggle = '切换错误视图';


	/*******************************************************************************
		调试：调试栏
	*******************************************************************************/

	l10nStrings.debugBarLabelToggle = '切换调试栏';

	l10nStrings.debugBarLabelViewsToggle = '切换调试视图';

	l10nStrings.debugBarLabelWatchAdd = '添加新的监控';

	l10nStrings.debugBarLabelWatchAll = '全部监控';

	l10nStrings.debugBarLabelWatchClear = '清除所有监控';

	l10nStrings.debugBarLabelWatchDelete = '删除此监控';

	l10nStrings.debugBarLabelWatchPlaceholder = '变量名';

	l10nStrings.debugBarLabelPassagePlaceholder = '片段名';

	l10nStrings.debugBarLabelPassagePlay = '播放片段';

	l10nStrings.debugBarLabelWatchToggle = '切换监控视图';

	l10nStrings.debugBarMesgNoWatches = '未设置监控';

	l10nStrings.debugBarTextAdd = '添加';

	l10nStrings.debugBarTextPassage = '片段';

	l10nStrings.debugBarTextViews = '代码';

	l10nStrings.debugBarTextWatch = '监控';


	/*******************************************************************************
		宏
	*******************************************************************************/

	// 后退、还原
	l10nStrings.macroBackText = '后退';

	// 返回、转回
	l10nStrings.macroReturnText = '返回';


	/*******************************************************************************
		[已弃用] 弹出框：自动加载
	*******************************************************************************/

	l10nStrings.autoloadTitle = '自动加载';

	l10nStrings.autoloadMesgPrompt = '存在自动保存。现在加载还是从头开始？';

	l10nStrings.autoloadTextCancel = '从头开始';

	l10nStrings.autoloadTextOk = '加载自动保存';


	/*******************************************************************************
		[已弃用] 弹出框：跳转到
	*******************************************************************************/

	l10nStrings.jumptoTitle = '跳转到';

	l10nStrings.jumptoMesgUnavailable = '目前没有可用的跳转点\u2026';


	/*******************************************************************************
		[已弃用] 弹出框：分享
	*******************************************************************************/

	l10nStrings.shareTitle = '分享';
})();
