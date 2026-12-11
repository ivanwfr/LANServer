//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_BUS.js                                            ● _TAG (261210:23h:38)
//└────────────────────────────────────────────────────────────────────────────┘
// ⚠ IMPORT {{{

/* exported BUS     */
/* globals js_log   */
import { js_log     } from "./js_log.js"

//}}}
let BUS = (function () {
// ⚠ INTERN log {{{
const MODULE_IN  = "⚫%cBUS 🟢\t\t ";
const MODULE_OUT = "⚫%cBUS 🟠\t\t";
let log_this = false;
let tag_this = false || log_this;
let tag_OOB  = false || tag_this;
//{{{
/* eslint-disable no-unused-vars */
 js_log.register({ module_name : "BUS"
                 , module_num  : 3
                 , log_this_fn : (state) => log_this = state
                 , tag_this_fn : (state) => tag_this = state });

let log                                        = js_log.log;
let console_clear                              = js_log.console_clear;
let lbB                                        = js_log.lbB;
let lfX                                        = js_log.lfX;
let b_X                                        = js_log.b_X;

let [lb0,lb1,lb2,lb3,lb4,lb5,lb6 ,lb7,lb8,lb9] = js_log.lbX;
let [lf0,lf1,lf2,lf3,lf4,lf5,lf6 ,lf7,lf8,lf9] = js_log.lfX;

//t LBB = lbB+lf8+"; background-color: #000; border: 3px inset #840;";
let LBB = lbB+lb0+lf5;
//}}}
/* eslint-enable  no-unused-vars */
//}}}
// ◯  PRIVATE       ● listeners ● queue     ● suspended {{{
//{{{
//┌────────────────────────────────────────────────────────────────────────────┐
//│ *BUS* The communication contract singleton.
//│     ● Everyone talks ONLY through this.
//│     ● No direct refs anywhere.
//└────────────────────────────────────────────────────────────────────────────┘
let listeners = Object.create( null ); // e_type -> Set<handler>
let     queue = [];
let suspend_level = 0;

/*_ log_listeners   ● List `e_type` Subscribers {{{*/
let log_listeners = function()
{
    Object.keys( listeners ).forEach((e_type) => {
        let count = listeners[e_type       ].size;
        let   lfx =       lfX[ count ? 5:8 ];
        log("%c "+ e_type +" %c "+ listeners[e_type].size +" listener"+((count>1) ?"s":"" ), LBB+lfx,LBB+lfx);

        listeners[e_type].forEach((handler) => {
            log("\t%c"+ (handler.name || handler.handler_name || "anonymous"), lf5);
        });
    });

    log("..."+ (queue.length || "No") +" pending notifications");
    queue.forEach((q) => {
        log("...%c "+q.e_type+" %c "+(q.details ? js_log.stringify(q.details) : ""), LBB,lf6);
    });

};
/*}}}*/
//}}}
//}}}
// 🟤 SUBSCRIBE     ● on        ● once {{{
/*● on      ● Subscribe {{{*/
let on = function(e_type, handler, handler_name=undefined) // optionnal clue
{
// ...look for a meaningful handler name {{{
if(!handler_name) handler_name         = handler.name || js_log.get_caller();
if(!handler.name) handler.handler_name = handler_name;
//}}}
// ⚠ {{{
let caller = " on "+e_type.padEnd(24)+", "+ handler_name;
if(tag_this) log(MODULE_IN+caller, LBB);
if(log_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//log(js_log.get_caller());
//}}}
    // ADD A NEW LISTENER {{{
    let set =   listeners[e_type]
        ||     (listeners[e_type] = new Set());

    //}}}
    // WARN DUPLICATE LISTENER {{{
    if( set.has( handler ) )
        log("⚠️ DUPLICATE subscription %c"+e_type+" ● "+handler_name+" ● ignored", LBB, lb0+lf3);

     set.add( handler );

    //}}}
    // RETURN THE UNSUBSCRIBE 'off' FUNCTION {{{
// ⚠ {{{
if(log_this) log_listeners();
//}}}
  //return () => listeners[e_type]?.delete( handler );
    return () => { off_e_type(e_type, handler); };
    //}}}
};
let off_e_type = function(e_type, handler)
{
    let handler_name = handler.name || js_log.get_caller();
    if(!handler.name ) handler.handler_name = handler_name;
// ⚠ {{{
let caller = "off_e_type("+e_type+", handler: "+ handler_name +")";
if(log_this) log(MODULE_IN+caller, LBB+lf8);
//}}}
    if( listeners[e_type] ) {
        listeners[e_type]?.delete( handler );
        if(       !listeners[e_type].size )
            delete listeners[e_type];
    }
    else {
        log("\t%c ❌ NO LISTENERS TO DELETE FOR: %c e_type=["+e_type+"]", LBB+lf2, lb0+lf2);
    }

    if(log_this) log_listeners();
};
/*}}}*/
/*● once    ● Subscribe `one-shot` {{{*/
let once = function(e_type, handler)
{
// ⚠ {{{
let caller = "once("+e_type+")";
if(tag_this) log(MODULE_IN+caller, LBB);
//}}}
    let off = BUS.on(e_type, (e) => { off(); handler(e); });
    return off;
};
/*}}}*/
/*● clear   ● Unregister subscribers {{{*/
let clear = function()
{
// ⚠ {{{
let caller = "clear";
if(tag_this) log(MODULE_IN+caller+": "+Object.keys(listeners).length+" listeners, queue length = "+queue.length, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ Testing helper: wipe all subscriptions
    //└────────────────────────────────────────────────────────────────────────┘
    for(let k of Object.keys(listeners)) delete listeners[k];
    queue.length         = 0;
    suspend_level        = 0;
    guarded_event = false;
    session_time         = performance.now();   // SESSION START-TIME
if(tag_this) log("%c ➔ "+Object.keys(listeners).length+" listeners", LBB);
};
/*}}}*/
//}}}
// 🔴 EMIT          ● emit      ● emit_OOB {{{
/*● emit_OOB {{{*/
let emit_OOB = function(e_type, details, _caller)
{
// ⚠ log {{{
let caller = "emit_OOB";
if( bypass_caller ) {
    log(MODULE_OUT+"✘ BYPASS GUARD ALREADY IN EFFECT ", LBB+lf2);
    log(   "\t%c⚠ for ["+bypass_caller+"]", LBB    );
}
//}}}
    let _caller_details = " "+Object.values(details||"")[0];

    if( guarded_event ) {
        bypass_caller = _caller+" "+ e_type + _caller_details;
// ⚠ log {{{
if(tag_OOB) log( MODULE_OUT
                +"BYPASSING: "+ guarded_event
             // +      "%c FOR: "+ bypass_caller.replace(/ /," 🚧 ")
             //, lbB+lb0+lf4
               , lbB+lb0+lf4
             //, lbB+lb0+lf4
               );
//}}}
    }
// ⚠ log {{{
if(tag_OOB && !guarded_event) log("%c"+caller+"%c No guarded event to bypass for "+ _caller+" "+ e_type + _caller_details, LBB+lf6,LBB+lf6);
//}}}
    emit(e_type, details, _caller);
};
/*}}}*/
/*● emit {{{*/
let emit     = function(e_type, details={}, _caller="") {
// ⚠ {{{
let caller =        (bypass_caller ?  "eOOB " : "emit ")+e_type.padEnd(20);
let l_x    =         bypass_caller ? lb0+lf4  : lb0+lf3 ;
let sym    =         bypass_caller ?   b_X[4] :   b_X[3];
//t sym    =         bypass_caller ?    "✨" : "🚀"   ; // ☑ 🚀 ✨ 💣 🔫 ⚡ 🚥 🚦📌
  if(tag_this)
    log(MODULE_OUT+caller
                 + "%c "+sym+" "+(_caller || js_log.get_caller()).padEnd(22)
               //+ "%c "        + js_log.ellipsis(Object.values(details||"").toString(), 16).padEnd(16)
                 + "%c "        + js_log.ellipsis( JSON.stringify(details||"")         , 48).padEnd(48)
                 , lbB+l_x
                 , lbB+l_x
                 , lb0+l_x
                 );
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

//}}}
    // NOBODY IS LISTENING {{{
if(!Object.keys(listeners).length)
    console    .warn(MODULE_OUT+"⚠ NOBODY IS LISTENING", LBB+lf2);

    //}}}
    // INFINITE CYCLE DETECTION {{{
    if(++emit_depth > EMIT_DEPTH_MAX)
    {
        --emit_depth;
        throw new Error(`Bus cycle detected at '${e_type}'`);
    }
    //}}}
try {
    // INSERT EMIT TIME STAMP {{{
    let ts = (performance.now() - session_time);

    //}}}
    // OOB NOTIFICATION BYPASSING *guarded_event* {{{
    if( bypass_caller )
    {
if(tag_this) log("\t\t%c⚠ OOB NOTIFICATION: ["+e_type+"] ● "+ queue.length +" pending notifications", lf8);
if(tag_this) log("\t\t%c⚠ While guarded_event=["+ guarded_event +"]"                                , lf8);
        notify_ev(e_type, details, ts);
        return;
    }

    //}}}
    // WHILE SUSPENDED, EVENTS ARE QUEUED... {{{
    if( suspend_level )
    {
        queue.push({ e_type , details , ts });
if(tag_this) log("\t%c⚠ While suspend_level.......=["+ suspend_level        +"] ● ["+e_type+"] event gets queued: "+ queue.length +" pending notifications", lb0+lf3);
        return;
    }

    //}}}
    // WHILE GUARDED  , EVENTS ARE QUEUED... {{{
    if( guarded_event )
    {
        queue.push({ e_type , details , ts });
if(tag_this) log("\t%c⚠ While guarded_event=["+ guarded_event +"] ● ["+e_type+"] event gets queued: "+ queue.length +" pending notifications", lb0+lf3);
        return;
    }

    //}}}
    // AND FLUSHED ON RESUME {{{
    notify_ev(e_type, details, ts);

    //}}}
}
finally { emit_depth--; }
};
/*}}}*/
// bypass_caller emit_depth {{{
const EMIT_DEPTH_MAX = 50;
let   emit_depth     =  0;
let   bypass_caller;
//}}}
//}}}
// 🟡 NOTIFY        ● notify_ev ● drain_q {{{
/*_ notify_ev    ● Notify `e_type` to subscribers {{{*/
// ⚠ ● session_time ● notifications ● guarded_event {{{
let         session_time = performance.now(); // SESSION START-TIME
let notifications        = 0;
let guarded_event = false;
//}}}
let notify_ev = function(e_type, details, ts)
{
// ⚠ {{{
let caller = "notify_ev("+e_type+")";
//(tag_this) console_clear("BUS."+caller);
if(log_this) log(MODULE_OUT+caller, LBB+lf4);
//}}}
    let set = listeners[e_type];
    if(!set) {
        log("%c❌ NO LISTENERS TO NOTIFY %c"+e_type+"%c { "+ Object.keys(details) +" }", LBB, LBB+lf4, LBB+lf5);
if( log_this ) log( details );
js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
        return;
    }
    //┌────────────────────────────────────────────────────────────────────────────┐
    //│ Guard against emit calls during a payload delivery
    //└────────────────────────────────────────────────────────────────────────────┘
    try {
        guarded_event = true;

        for(let fn of [...set]) { // use a copy so handlers can unsubscribe while iterating
            try {
                guarded_event = "Notifying "+(fn.name || e_type);
                notifications += 1;
if(log_this) log("⚠\t%c ✅ SENDING #"+ notifications.toFixed().padEnd  (3)
                 + "%c ⏲ "         +            ts.toFixed().padStart(4)+"ms"
                 + "%c "+e_type
                 ,  lb0+lfX[notifications % 10]
                 ,  lb0+lf9
                 ,  lb2+lf4
                );
                fn( details );
            }
            catch (err) {
                console.error(`[BUS.notify_ev] handler failed for "${e_type}"`, err);
            }
        }
    }
    finally {
if(log_this) log(MODULE_OUT+caller+" DELIVERED", LBB+lf4);
if(log_this) log("%c\t⚠ "+(queue.length ? ("Draining "+queue.length+" pending notifications") : "No backlog"), LBB+lfX[queue.length ? 3:8]);
        guarded_event = false;
        drain_q();
    }
};
/*}}}*/
/*_ drain_q     ● deliver queued events backlog {{{*/
let drain_q = function()
{
// ⚠ {{{
let caller = "drain_q";
if(log_this) log(MODULE_OUT+caller, LBB+lf3);
//(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ As `queue` may change during loop handling:
    //│ 1. open a new one to stack fresh events
    //│ 2. while working on its current contents to drain the `backlog`
    //└────────────────────────────────────────────────────────────────────────┘
    while( queue.length )
    {
        let backlog = [ ...queue ]; // copy current queue backlog
        queue       = [];
        for(let {               e_type , details , ts } of backlog) {
if(tag_this) log(MODULE_OUT+caller+"("+e_type+")", LBB+lf3);
            try { notify_ev( e_type , details , ts ); }
            catch( err ) {
                console.error(`[BUS.resume] handler failed for "${e_type}"`, err);
            }
        }
    }
    if( bypass_caller ) {
if(tag_OOB) log("%c CLEARED: \t%c"+bypass_caller.replace(/ /," 🚧 "), LBB+lb6,LBB+lf6);
        bypass_caller = "";
    }
};
/*}}}*/
//}}}
// 🟠 SUSPEND       ● suspend   ● resume {{{
/*● suspend ● Events Buffering {{{*/
let suspend = function()
{
// ⚠ {{{
let caller = "suspend";
if(tag_this) log(MODULE_IN+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ Useful during bulk model writes
    //└────────────────────────────────────────────────────────────────────────┘
    suspend_level += 1;
if(tag_this) log("..."+ (queue.length || "No") +" pending notifications");
};
/*}}}*/
/*● resume  ● Events Delivering {{{*/
let resume = function()
{
// ⚠ {{{
let caller = "resume";
if(tag_this) log(MODULE_IN+caller+": "+ queue.length +" pending notifications"                       , LBB, lb0);
if(tag_this) log("%c QUEUED events notification resumed: "+ queue.length +" pending notifications", lbB+lf5);
//}}}

    suspend_level
        = Math.max(suspend_level-1, 0);

    if(!suspend_level )
        drain_q();
};
/*}}}*/
//}}}
// 🔵 PUBLIC        ● EVENT     ● STATE     ● API {{{
//● EVENTS {{{
const EVENT5_CANCEL                 = "EVENT5_CANCEL";

const CNTRL_STATE_CHANGED           =   "CNTRL.STATE_CHANGED";

const N_ARRAY_ADD                   = "N_ARRAY.ADD";
const N_ARRAY_DELETE_LAST_AUTO_SAVE = "N_ARRAY.DELETE_LAST_AUTO_SAVE";
const N_ARRAY_UPDATE                = "N_ARRAY.UPDATE";
const N_ARRAY_UPDATED               = "N_ARRAY_UPDATED";

const N_FETCH_NOTES_LOADED          = "N_FETCH.NOTES_LOADED";
const N_FETCH_DOWNLOAD              = "N_FETCH.DOWNLOAD";
const N_FETCH_REQUEST_UPLOAD        = "N_FETCH.UPLOAD";
const N_FETCH_STATUS                = "N_FETCH.STATUS";

const VIEW_DELETE_NOTE              =    "VIEW.DELETE_NOTE";     // emit by UI   NOTE TABLE ❌ BUTTON
const VIEW_LAYOUT_NOTES             =    "VIEW.LAYOUT_NOTES";
const VIEW_SAVE_NOTE                =    "VIEW.SAVE_NOTE";       // emit by UI   SAVE BUTTON
const VIEW_SELECT_NOTE              =    "VIEW.SELECT_NOTE";     // emit by UI   NOTE TABLE

const EVENTS                = {        EVENT5_CANCEL
                            ,          CNTRL_STATE_CHANGED

                            ,          N_ARRAY_ADD
                            ,          N_ARRAY_DELETE_LAST_AUTO_SAVE
                            ,          N_ARRAY_UPDATE
                            ,          N_ARRAY_UPDATED

                            ,          N_FETCH_DOWNLOAD
                            ,          N_FETCH_NOTES_LOADED
                            ,          N_FETCH_REQUEST_UPLOAD
                            ,          N_FETCH_STATUS

                            ,          VIEW_DELETE_NOTE
                            ,          VIEW_LAYOUT_NOTES
                            ,          VIEW_SAVE_NOTE
                            ,          VIEW_SELECT_NOTE
                            };
//}}}
//● STATES {{{
const STATE1_IDLE     =  "STATE1_IDLE"     ;
const STATE2_EDITING  =  "STATE2_EDITING"  ;
const STATE3_SAVING   =  "STATE3_SAVING"   ;
const STATE4_DELETING =  "STATE4_DELETING" ;

const STATES          = { STATE1_IDLE
                        , STATE2_EDITING
                        , STATE3_SAVING
                        , STATE4_DELETING
                        };
//}}}
/*● API {{{*/
return { name: "BUS"
    ,    STATES
    , ...STATES
    ,    EVENTS
    , ...EVENTS
    ,    on
    ,    once
    ,    emit
    ,    emit_OOB

    ,    suspend
    ,    resume

    ,    clear

    ,    get_session_time : () => session_time

    // DEBUG
    , get listeners()   { return listeners; }
    , get tag_this()    { return  tag_this; }
    , log_listeners

};
//}}}
//}}}
})();
// export {{{
export { BUS       }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . BUS = BUS  ;
//}}}
let js_BUS_test = (function () { //{{{
// TEST_DESCRIPTIONS {{{
// ON_DESCRIPTION {{{
const ON_DESCRIPTION = `
┌──────────────────────────────────────────────────────┐
│ TO ADD A LISTENER:
│  let off = BUS.on(e_type, fn);
│  use ▲▲▲ to unsubscribe      ▲▲ will be called
│                              to notify e_type events
└──────────────────────────────────────────────────────┘`;
//}}}
// FN_DESCRIPTION {{{
const FN_DESCRIPTION = `
┌─────────────────────────────────────────────────────────────────────────┐
│ test_fn : (payload) => {
│   log("\t⏩ fn("+(payload ? js_log.stringify(payload) : "")+")");
│ };
└─────────────────────────────────────────────────────────────────────────┘`;
//}}}
// ONCE_DESCRIPTION {{{
const ONCE_DESCRIPTION = `
┌──────────────────────────────────────────────────────┐
│ TO ADD A LISTENER FOR A SINGLE EVENT:
│  BUS.once(e_type, fn);
│  ...will unsusbscribe after first event
└──────────────────────────────────────────────────────┘`;
//}}}
// EMIT_DESCRIPTION {{{
const EMIT_DESCRIPTION = `
┌──────────────────────────────────────────────────────┐
│ TO DISPATCH NOTIFICATION of an e_type event:
│  BUS.emit(e_type);
└──────────────────────────────────────────────────────┘`;
//}}}
// SUSPEND_DESCRIPTION {{{
const SUSPEND_DESCRIPTION = `
┌──────────────────────────────────────────────────────┐
│ TO SUSPEND EVENTS NOTIFICATION
│   BUS.suspend();
│   ................... DO SYNC STUFF
│   BUS.resume();
│ → To be used to SYNC-INJECT more than one payload
└──────────────────────────────────────────────────────┘`;
//}}}
// CLEARED_DESCRIPTION {{{
const CLEARED_DESCRIPTION = `
┌──────────────────────────────────────────────────────┐
│ EMIT WITH NO LISTENERS
│ 1. BUS.clear();
│ 2. BUS.emit(e_type);
│ ✅ console warning expected
└──────────────────────────────────────────────────────┘`;
//}}}
//}}}
// INTERN log {{{
/* eslint-disable no-unused-vars */
let log                                        = js_log.log;
let LBB                                        = js_log.LBB;

let [b_0,b_1,b_2,b_3,b_4,b_5,b_6 ,b_7,b_8,b_9] = js_log.b_X;
let [lb0,lb1,lb2,lb3,lb4,lb5,lb6 ,lb7,lb8,lb9] = js_log.lbX;
let [lf0,lf1,lf2,lf3,lf4,lf5,lf6 ,lf7,lf8,lf9] = js_log.lfX;
/* eslint-enable  no-unused-vars */
//}}}
/*_ run {{{*/
/* eslint-disable no-useless-assignment */
// E_TYPE PAYLOAD {{{
const E_TYPE = "TEST";
const PAYLOAD
    = [     "payload #0 ◯ "
        ,   "payload #1 🟤"
        ,   "payload #2 🔴"
        ,   "payload #3 🟠"
        ,   "payload #4 🟡"
        ,   "payload #5 🟢"
        ,   "payload #6 🔵"
        ,   "payload #7 🟣"
        ,   "payload #8 ⚫"
        ,   "payload #9 ⚪️"
    ];
//}}}
let run = function()
{
// log ● fn(payload) {{{
let caller = "js_BUS_test.run";
log("%c"+caller, LBB);

let fn     = (payload) => log("\t%c ⏩ fn("+(payload ? js_log.stringify(payload) : "")+")", lb0+lf4);
let off;
let p_num  = 0;

//}}}
    // OFF=ON {{{
    console.groupCollapsed("%c🟢on", LBB);
    log("%c"+ ON_DESCRIPTION       , lb0+lf5);
    log("%c"+ FN_DESCRIPTION       , lb0+lf3);
    log("%c off = on:", lb0); off  = BUS.on  (E_TYPE, fn);
    console.groupEnd();
    //}}}
    // EMIT..OFF {{{
    console.groupCollapsed("%c🟡emit .. 🔴off", LBB);
    log("%c"+ EMIT_DESCRIPTION     , lb0+lf4);
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    log("%c off:"     , lb0); off(); off = null;
    console.groupEnd();
    //}}}
    // ONCE..EMIT {{{
    console.groupCollapsed("%c🟢once .. 🟡emit", LBB);
    log("%c"+ ONCE_DESCRIPTION     , lb0+lf5);
    log("%c off = on:", lb0);        BUS.once(E_TYPE, fn);
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    console.groupEnd();
    //}}}
    // ON..EMIT..SUSPEND..RESUME..OFF {{{
    console.groupCollapsed("%c🟢on   .. 🟡emit .. 🔵suspend .. 🔵resume .. 🔴off", LBB);
    log("%c"+ SUSPEND_DESCRIPTION  , lb0+lf6);
    log("%c off= on"  , lb0); off  = BUS.on  (E_TYPE, fn);
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    log("%c suspend:" , lb0);        BUS.suspend();
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    log("%c resume:"  , lb0);        BUS.resume();
    log("%c off:"     , lb0); off(); off = null;
    console.groupEnd();
    //}}}
    // CLEAR..EMIT ✅ ERROR EXPECTED {{{
    console.groupCollapsed("%c🟢clear   .. 🔴emit", LBB);
    log("%c"+ CLEARED_DESCRIPTION  , lb0+lf6);
    log("%c clear:"   , lb0);        BUS.clear();
    log("%c emit:"    , lb0);        BUS.emit(E_TYPE, { payload: PAYLOAD[++p_num % 10] }, caller);
    console.groupEnd();
    //}}}
};
/* eslint-enable  no-useless-assignment */
/*}}}*/
/*● return {{{*/
return { run };
//}}}
})();
export { js_BUS_test            }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . js_BUS_test = js_BUS_test  ;
//}}}
