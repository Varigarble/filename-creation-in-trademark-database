// ==UserScript==
// @name         Document Title Creator
// @namespace    http://tampermonkey.net/
// @version      2026-07-22 Redacted
// @description  Produce copyable document titles from page content 
// @author       Varigarble
// @match        https://*****/*****/*****/*
// @icon         https://*****.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

	var TrademarkName = document.getElementById("M1_CP_wR_xlblTrademarkName").innerHTML;

    var ClassWord = " Class ";

	var GoodsTable = document.getElementById("M1_CP_wTG_gridTrademarkGood");

	var gttr = GoodsTable.getElementsByTagName("tr");

	var ClassArray = [];

	for (var element of gttr) {
		ClassArray.push(element.getElementsByTagName("td")[2].innerHTML);
		}

	ClassArray = ClassArray.slice(1,);

    if (ClassArray.length >1){
		ClassWord = " Classes ";
		}

	var ClassList = ClassArray.join(', ');

    var Country = " - US - ";

	const d = new Date();
    var Mo = String(d.getMonth()+1);
    if (Mo.length == 1){
		Mo = "0" + Mo;
		}
    var Day = String(d.getDate());
    if (Day.length == 1){
		Day = "0" + Day;
		}
    var Year = String(d.getFullYear());
	var Today = Mo + Day + Year;

	var DocTitle = TrademarkName + ClassWord + ClassList + Country + "_ " + Today;
	document.getElementById("lblwebTMSHeaderButtonNode").innerHTML = DocTitle;

})();

