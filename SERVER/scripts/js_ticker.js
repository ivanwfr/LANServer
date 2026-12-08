//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_ticker.js    ● $APROJECTS/LANServer/SERVER       ● _TAG (261207:02h:18) │
//└────────────────────────────────────────────────────────────────────────────┘
// ⚠ IMPORT {{{

/* exported js_ticker   */
/* globals  js_log      */
import {    js_log  } from "./js_log.js"

//}}}
let js_ticker = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c⚫js_ticker\t\t● ";
let   log_this = false;
let   tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register( { module_name : "js_ticker"
                 , module_num  : 0
                 , log_this_fn : (state) => log_this = state
                 , tag_this_fn : (state) => tag_this = state } );

let log                                        = js_log.log;
let console_clear                              = js_log.console_clear;

let ellipsis                                   = js_log.ellipsis;
let get_src_link                               = js_log.get_src_link;

let lbB                                        = js_log.lbB;

let b_X                                        = js_log.b_X;
let lbX                                        = js_log.lbX;
let lfX                                        = js_log.lfX;
let [b_0,b_1,b_2,b_3,b_4,b_5,b_6 ,b_7,b_8,b_9] = js_log.b_X;
let [lb0,lb1,lb2,lb3,lb4,lb5,lb6 ,lb7,lb8,lb9] = js_log.lbX;
let [lf0,lf1,lf2,lf3,lf4,lf5,lf6 ,lf7,lf8,lf9] = js_log.lfX;

let LBB = lbB+lf8+"; background-color: #444; border: 3px inset #888;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ PRIVATE {{{
const INTERVAL_MS_MAX   = 10000;

let   interval_ms       = 5000;
let   handler_fnc;
//}}}
//┌────────────────────────────────────────────────────────────────────────────┐
//│ SETUP
//└────────────────────────────────────────────────────────────────────────────┘
/* setInterval...start {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 1.  setInterval     ● May set, change or clear interval and handler
//└────────────────────────────────────────────────────────────────────────┘
let   setInterval = function(handler_arg, interval_ms_arg)
{
    let caller = "setInterval ";
if(tag_this) log(MODULE+caller+b_1 +"js_ticker.setInterval("+(handler_arg ? handler_arg.name : handler_arg)+", "+interval_ms_arg+")", LBB);

    let do_not_sync = is_running();

    if(   (interval_ms_arg != undefined  )
       && (interval_ms_arg != interval_ms))
        changeInterval((interval_ms_arg || 0), do_not_sync);

    if(   (handler_arg != undefined  )
       && (handler_arg != handler_fnc))
        changeHandler ( handler_arg          , do_not_sync);

    if(   (interval_ms != interval_ms_arg)
       || (handler_arg != handler_fnc)
      ) {
        if( !do_not_sync ) sync();
    }
//⚠ {{{
    else {
if(log_this) log(caller+": INTERVAL AND HANDLER UNCHANGED");
    }
//}}}

    return js_ticker;
};
/*}}}*/
/*  changeInterval {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 1.1 changeInterval  ● May set, change or clear the loop interval
//└────────────────────────────────────────────────────────────────────────┘
let changeInterval = function(interval_ms_arg, do_not_sync)
{
// ⚠ {{{
    let caller = "changeInterval ";
if(tag_this) log(MODULE+caller+"%c"+b_1+b_1 +"js_ticker.changeInterval("+interval_ms_arg+")", LBB,lbB);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    // ● interval_ms unchanged {{{
    if(interval_ms == interval_ms_arg) {
if(log_this) log(caller+": INTERVAL UNCHANGED ["+ interval_ms +"]");

        return js_ticker;
    }
    //}}}
    // ●  interval [MAX] {{{
    if(interval_ms_arg > INTERVAL_MS_MAX)
    {
        console.warn("js_ticker: interval_ms cap at "+ INTERVAL_MS_MAX +"ms");
        interval_ms = INTERVAL_MS_MAX;
    }
    //}}}
    // ●  interval [min] ● 0 will stop the loop {{{
    else if(interval_ms_arg >= 0)
    {
        interval_ms = Math.max(0, interval_ms_arg);
        if(!do_not_sync && interval_ms === 0) stop();
    }
    //}}}
    // ●  interval unchanged {{{
    else {
if(log_this) log("...interval unchanged ["+ interval_ms +"]");
    }
    //}}}
    if(!do_not_sync)
        sync();

    return js_ticker;
};
/*}}}*/
/*  changeHandler {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 1.2 changeHandler   ● May set, change or remove the callback handler
//└────────────────────────────────────────────────────────────────────────┘
let changeHandler = function(handler_arg, do_not_sync)
{
// ⚠ {{{
    let caller = "changeHandler ";
if(tag_this) log(MODULE+caller+b_1+b_2 +"js_ticker.changeHandler("+ (handler_arg ? handler_arg.name : handler_arg) +")", LBB);
//}}}
    // ● handler_fnc unchanged {{{
    if( handler_arg == handler_fnc)
    {
if(log_this) log("...handler unchanged ["+ handler_fnc.name +"]");

        return js_ticker;
    }
    //}}}
    // ● handler_fnc (required) {{{
    if( handler_arg )
    {
        if(typeof         handler_arg == "function") {
            handler_fnc = handler_arg;
            if(typeof handler_fnc.name == "undefined")
                handler_fnc.name = js_log.get_caller();
        }
        else {
            console.warn("handler_arg is "+ (typeof handler_arg) +" ** function required **");
            handler_fnc = null;
        }
    }
    if( !handler_fnc )
    {
        console.warn("js_ticker: NO HANDLER TO CALL");
    }
    //}}}
    if(!do_not_sync)
        sync();

    return js_ticker;
};
/*}}}*/
//┌────────────────────────────────────────────────────────────────────────────┐
//│ RUN
//└────────────────────────────────────────────────────────────────────────────┘
//{{{
let   timeout           = null;
//}}}
/*_ is_running {{{*/
let is_running = function()
{
    return !!timeout;
};
/*}}}*/
/*  sync {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 1.3 sync            ● May start or stop by checking handler or interval
//└────────────────────────────────────────────────────────────────────────┘
let sync = function()
{
    let caller = "sync ";
if(tag_this) log(MODULE+caller+b_1+b_3 +"js_ticker.sync", LBB);
    // 1. START: [interval_ms] and [handler_fnc] {{{
    if(interval_ms && handler_fnc)
    {
        start();
    }
    //}}}
    // 2. STOP : [no interval] OR [no handler_fnc] {{{
    else {
        stop();
    }
    //}}}
};
/*}}}*/
/* start {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 2.  start           ● May stop on missing interval or handler
//└────────────────────────────────────────────────────────────────────────┘
let   start = function()
{
    let caller = "start ";
if(tag_this) log(MODULE+caller+b_2 +"js_ticker.start", LBB);

    // interval or handler_fnc gone
    if(!interval_ms || typeof handler_fnc !== "function")
        return stop();

    // start sync
    if( timeout ) { clearTimeout( timeout ); timeout = null; }

    loop();

    return js_ticker;
};
/*}}}*/
/* stop {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 3.  stop            ● May interrupt a schedule timeout
//└────────────────────────────────────────────────────────────────────────┘
let   stop = function()
{
    let caller = "stop ";
if(tag_this) log(MODULE+caller+b_3 +"js_ticker.stop", LBB);

    if( timeout ) { clearTimeout( timeout ); timeout = null; }
    return js_ticker;
};
/*}}}*/
/* loop {{{*/
//┌────────────────────────────────────────────────────────────────────────┐
//│ 4.  loop            ● May stop on missing handler, schedule next loop
//└────────────────────────────────────────────────────────────────────────┘
let   loop = function()
{
    if( timeout ) { clearTimeout( timeout ); timeout = null; }

    // handler_fnc gone
    if(typeof handler_fnc !== "function")
        stop();

    // handler_fnc call
    try {
        handler_fnc();
    } catch(ex) {
        if(handler_fnc) {
            console.warn(b_2 +" handler_fnc "+handler_fnc.name+" Exception:\n"+ ex);
            stop();
            handler_fnc = null;
            console.warn(b_2 +" handler_fnc nullified");
        }
        return;
    }

    // next tick re-arm
    if( interval_ms > 0)
        timeout = setTimeout(loop, interval_ms);

//┌────────────────────────────────────────────────────────────────────────────┐
//│ Devtools CALL STACK PILE-UP:
//│ Settings(◯) → Preferences → Debugger → "Disable async stack traces"
//└────────────────────────────────────────────────────────────────────────────┘

};
/*}}}*/

// ⚠ PUBLIC setInterval start stop  changeHandler changeHandler {{{
return {  setInterval
    ,     start
    ,     stop
    ,     changeHandler
    ,     changeInterval
    , get tag_this()    { return tag_this      ; }
    , set tag_this(val) {        tag_this = val; }
};
//}}}
})();
// ⚠ EXPORT {{{
export { js_ticker }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . js_ticker = js_ticker;
//}}}

//┌────────────────────────────────────────────────────────────────────────────┐
//│ TEST
//└────────────────────────────────────────────────────────────────────────────┘
/* ⚠  js_ticker_TEST {{{*/
/* globals note_DETAILS */
/* eslint-disable quotes */
let js_ticker_TEST = (function() {
/*_  test {{{*/
//    USAGE {{{
const USAGE = `
RUN  TEST SUITE:
    js_ticker_TEST.run(9)

RUN SINGLE TEST:
    js_ticker_TEST.run([1-8])

 1 🟤 SET    HANDLER  \t SET    INTERVAL → 1000ms
 2 🔴 CHANGE HANDLER
 3 🟠 CHANGE INTERVAL → 3000ms
 4 🟡 CALLING WITH NO ARGS: // null effect
 5 🟢 start // will sync if already running
 6 🔵 CHANGE HANDLER  \t CHANGE INTERVAL → 1000ms
 7 🟣 CHANGE HANDLER
 8 ⚫ CHANGE INTERVAL → 500ms
 0 ◯  STOP
`;
let LBB = "border-radius: 0.5em; font-size: 150%; background-color: #111; border: 3px inset #888;";
//}}}
let test = async function(num="USAGE")
{
    if(num == "USAGE") {
        console.log("%c"+USAGE, "color: salmon;", LBB);
        return "...";
    }

js_ticker.tag_this = true;
    let test_suite = (num == 9);

    if(num==1 || test_suite) {
if(!test_suite) console.clear();
        console.log("%c 1 🟤 SET    HANDLER  \t SET    INTERVAL → 1000ms:", LBB);
        console.log(`js_ticker.   setInterval(() => console.log("🟢 TIC" ) , 1000);`);
        /*........*/ js_ticker.   setInterval(() => console.log("🟢 TIC" ) , 1000);
        if(test_suite) await sleep(3000);
    }

    if(num==2 || test_suite) {
if(!test_suite) console.clear();
        console.log("%c 2 🔴 CHANGE HANDLER:", LBB);
        console.log(`js_ticker.   setInterval(() => console.log("🔵 TOC" )       );`);
        /*........*/ js_ticker.   setInterval(() => console.log("🔵 TOC" )       );
        if(test_suite) await sleep(3000);
    }

    if(num==3 || test_suite) {
if(!test_suite) console.clear();
        console.log("3 🟠 CHANGE INTERVAL → 3000ms:");
        console.log(`js_ticker.   setInterval(undefined, 3000);`);
        /*........*/ js_ticker.   setInterval(undefined, 3000);
        if(test_suite) await sleep(3000);
    }

    if(num==4 || test_suite) {
//(!test_suite) console.clear();
        console.log("%c 4 🟡 CALL WITH NO ARGS: // NULL EFFECT", LBB);
        console.log(`js_ticker.   setInterval();`);
        /*........*/ js_ticker.   setInterval();
        if(test_suite) await sleep(1000);
    }

    if(num==5 || test_suite) {
//(!test_suite) console.clear();
        console.log("%c 5 🟠 START: // WILL SYNC IF ALREADY RUNNING", LBB);
        console.log(`js_ticker.         start();`);
        /*........*/ js_ticker.         start();
        if(test_suite) await sleep(1000);
    }

    if(num==6 || test_suite) {
//(!test_suite) console.clear();
        console.log("%c 6 🟠 STOP:", LBB);
        console.log(`js_ticker.          stop();`);
        /*........*/ js_ticker.          stop();
        if(test_suite) await sleep(1000);
    }

    if(num==7 || test_suite) {
if(!test_suite) console.clear();
        console.log("%c 7 🟢 CHANGE HANDLER  \t CHANGE INTERVAL → 1000ms:", LBB);
        let fn = (typeof note_DETAILS != "undefined") ? note_DETAILS : undefined;
        console.log(`js_ticker.   setInterval(() => note_DETAILS.toggleAttribute("open"), 1000);`);
        if( fn )     js_ticker.   setInterval(() => note_DETAILS.toggleAttribute("open"), 1000);
        if(test_suite) await sleep(3000);
    }

    if(num==8 || test_suite) {
if(!test_suite) console.clear();
        console.log("%c 8 🔵 CHANGE HANDLER:", LBB);
        console.log(`js_ticker. changeHandler(() => console.log("🔵 HANDLER CHANGED" ));`);
        /*........*/ js_ticker. changeHandler(() => console.log("🔵 HANDLER CHANGED" ));
        if(test_suite) await sleep(3000);
    }

    if(num==9 || test_suite) {
if(!test_suite) console.clear();
        console.log("%c 9 🟣 CHANGE INTERVAL → 500ms:", LBB);
        console.log(`js_ticker.changeInterval( 500 );`);
        /*........*/ js_ticker.changeInterval( 500 );
        if(test_suite) await sleep(3000);
    }

    if(num==0 || test_suite) {
        console.log("%c 0 ⚫ STOP", LBB);
        console.log(`js_ticker.          stop();`);
        /*........*/ js_ticker.          stop();

        console.log("...DONE");
js_ticker.tag_this = false;
    }
console.log("%c"+USAGE, "color: salmon;");
    return "...done";
};
/*}}}*/
/*● sleep {{{*/
let sleep = async function(delay)
{
    console.log("sleeping for "+delay+" ms");
    await new Promise(function executor(resolve/*,reject*/) {
        setTimeout(() => resolve(), delay);
    });
};
/*}}}*/
    return { name: "js_ticker_TEST"
         ,   run : (num) => { test(num); } // hide console logging the Promise
        //   run : (num) =>   test(num)    // show console logging the Promise
    };
})();
// ⚠ EXPORT {{{
export { js_ticker_TEST }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . js_ticker_TEST = js_ticker_TEST;
//}}}
/* eslint-enable  quotes */
/*}}}*/
