//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_BUS.js                                            ● _TAG (261225:19h:49)
//└────────────────────────────────────────────────────────────────────────────┘
// ⚠ IMPORT {{{

/* exported BUS     */
/* globals js_log   */
import { js_log     } from "./js_log.js"

//}}}
let BUS = (function () {
// ⚠ INTERN log {{{
const MODULE_IN  = "⚫%cBUS✅✅✅\t ";
const MODULE_OUT = "⚫%cBUS🟠🟠🟠\t";
let log_this = false;
let tag_this = false || log_this;
let tag_OOB  = false || tag_this;
let verbose  = false;//true; //FIXME
//{{{
/* eslint-disable no-unused-vars */
js_log.register({ module_name: "BUS"
                , module_num : 3
                , log_this_fn: (state) => log_this = state
                , tag_this_fn: (state) => tag_this = state });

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
    let num=0;
    Object.keys( listeners ).forEach((e_type) => {
        //  count = listeners[e_type       ].size;
        listeners[e_type].forEach((handler) => {
            let payload     = SIGNATURE_BUS_on[e_type]?.payload || "payload undefined";
            let module_name = SIGNATURE_BUS_on[e_type]?.module_name || "MODULE";
            log(++num+"\t"
                 +"%c"  +       e_type.padStart(32)
                 +"%c " +  module_name.padEnd(10)
                 +"%c"  + (handler.name || handler.handler_name || "anonymous").padStart(32)
                 +"%c " +  payload
                 , LBB+lf3
                 , lb0+lfX[ js_log.get_module_num(module_name) ]
                 , lb0+lf3
                 , lb0+lf9+"border:1px solid #FFF; border-radius:1em;");
        });
    });

    log("..."+ (queue.length || "No") +" pending notifications");
    queue.forEach((q) => {
        log("...%c "+q.e_type+" %c "+(q.payload ? js_log.stringify(q.payload) : ""), LBB,lf6);
    });

};
/*}}}*/
//}}}
//}}}
// 🟤 SUBSCRIBE     ● on        ● once {{{
/*● on      ● Subscribe {{{*/
//t on = function(e_type, handler, handler_name=undefined) // optionnal clue
let on = function(e_type, handler, arg3, arg4)
{
// ● [handler_name] ● [payload_keys] {{{

//┌────────────────────────────────────────────────────────────────────────────┐
//│ Use [arg3] as a fallback for `handler_name`
//│ to replace some anonymous **href:line:col** such as: **js_CNTRL.js:341:15**
//└────────────────────────────────────────────────────────────────────────────┘
let module_name  = arg4 || js_log.get_caller_module_name();
let handler_name = (typeof arg3 == "string" ) ?   arg3   : undefined;
let payload_keys = Array.isArray(    arg3   ) ?   arg3   : undefined;

//┌────────────────────────────────────────────────────────────────────────────┐
//│ Collect `BUS_EVENT` `handler function` signature `object arg` `keys`
//└────────────────────────────────────────────────────────────────────────────┘
//if( payload_keys )
    SIGNATURE_BUS_on[ e_type ] = { module_name, handler: handler.name , payload: payload_keys };

//┌────────────────────────────────────────────────────────────────────────────┐
//│ Look for a meaningful handler name:
//│   ● The function.name property
//│ ...or fallback to:
//│   ● The subscribing caller nname
//└────────────────────────────────────────────────────────────────────────────┘
if(!handler_name)         handler_name = handler.name || js_log.get_caller();
if(!handler.name) handler.handler_name = handler_name;

//}}}
// ⚠ {{{
let caller = " on";
if(tag_this) log(MODULE_IN+caller+"%c"+e_type.padEnd(32)+"%c"+ handler_name.padEnd(32)+"%c"+JSON.stringify(payload_keys||[])
                 , LBB            ,lb0+lf5              ,lb0+lf3                          ,lb0+lf4);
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
        listeners[e_type]?.delete( handler );   // Object.delete()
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
let emit_OOB = function(e_type, payload, _caller)
{
// ⚠ log {{{
let caller = "emit_OOB";
if( eOOB_caller ) {
    log(MODULE_OUT+"✘ BYPASS GUARD ALREADY IN EFFECT ", LBB+lf2);
    log("\t%c"    +"⚠ FOR ["+eOOB_caller+"]"        , LBB    );
    js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
}
//}}}
    let _caller_details = " "+Object.values(payload||"")[0];

    if( guarded_event )
    {
        eOOB_caller += (eOOB_caller ? "\n":"")+ _caller+" "+ e_type + _caller_details;
// ⚠ log {{{
if(tag_OOB) log( MODULE_OUT
                +"BYPASSING: "+ guarded_event
             // +      "%c FOR: "+ eOOB_caller.replace(/ /," 🚧 ")
             //, lbB+lb0+lf4
               , lbB+lb0+lf4
             //, lbB+lb0+lf4
               );
//}}}
    }
// ⚠ log {{{
if(tag_OOB && !guarded_event) log("%c"+caller+"%c No guarded event to bypass for "+ _caller+" "+ e_type + _caller_details, LBB+lf6,LBB+lf6);
//}}}
    emit(e_type, payload, _caller);
};
/*}}}*/
/*● emit {{{*/
let emit     = function(e_type, payload={}, _caller="") {
// ⚠ {{{
let caller =        (eOOB_caller ?  "eOOB " : "emit ")+e_type.padEnd(20);
let l_x    =         eOOB_caller ? lb0+lf4  : lb0+lf3 ;
let sym    =         eOOB_caller ?   b_X[4] :   b_X[3];
//t sym    =         eOOB_caller ?    "✨" : "🚀"   ; // ☑ 🚀 ✨ 💣 🔫 ⚡ 🚥 🚦📌
  if(tag_this)
    log(MODULE_OUT+caller
                 + "%c "+sym+" "+(_caller || js_log.get_caller()).padEnd(22)
               //+ "%c "        + js_log.ellipsis(  Object.values(payload||"").toString(), 16).padEnd(16)
                 + "%c "        + js_log.ellipsis( JSON.stringify(payload||"")           , 48).padEnd(48)
                 , lb0+l_x
                 , lb0+l_x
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
    if( eOOB_caller )
    {
if(tag_this) log("\t\t%c⚠ OOB NOTIFICATION: ["+e_type+"] ● "+ queue.length +" pending notifications", lf8);
if(tag_this) log("\t\t%c⚠ While guarded_event=["+ guarded_event +"]"                                , lf8);
        notify_ev(e_type, payload, ts);
        return;
    }

    //}}}
    // WHILE SUSPENDED, EVENTS ARE QUEUED... {{{
    if( suspend_level )
    {
        queue.push({ e_type , payload , ts });
if(tag_this) log("\t%c⚠ While suspend_level.......=["+ suspend_level        +"] ● ["+e_type+"] event gets queued: "+ queue.length +" pending notifications", lb0+lf3);
        return;
    }

    //}}}
    // WHILE GUARDED  , EVENTS ARE QUEUED... {{{
    if( guarded_event )
    {
        queue.push({ e_type , payload , ts });
if(tag_this) log("\t%c⚠ While guarded_event=["+ guarded_event +"] ● ["+e_type+"] event gets queued: "+ queue.length +" pending notifications", lb0+lf3);
        return;
    }

    //}}}
    // AND FLUSHED ON RESUME {{{
    notify_ev(e_type, payload, ts);

    //}}}
}
finally { emit_depth--; }
};
/*}}}*/
// eOOB_caller emit_depth {{{
const EMIT_DEPTH_MAX = 50;
let   emit_depth     =  0;
let   eOOB_caller;
//}}}
//}}}
// 🟠 NOTIFY        ● notify_ev ● drain_q {{{
/*_ notify_ev    ● Notify `e_type` to subscribers {{{*/
// ⚠ ● session_time ● notifications ● guarded_event {{{
let         session_time = performance.now(); // SESSION START-TIME
let notifications        = 0;
let guarded_event = false;
//}}}
let notify_ev = function(e_type, payload, ts)
{
// ⚠ {{{
let caller = "notify_ev("+e_type+")";
//(tag_this) console_clear("BUS."+caller);
if(log_this) log(MODULE_OUT+caller, LBB+lf4);
//}}}
    let set = listeners[e_type];
    if(!set) {
        log("%c❌ NO LISTENERS TO NOTIFY %c"+e_type+"%c { "+ ((typeof payload == "string") ? payload : Object.keys(payload)) +" }", LBB, LBB+lf4, LBB+lf5);
if( log_this ) log( payload );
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

//if(log_this || verbose)
if(SIGNATURE_BUS_on[e_type])
                BUS.assert_handler_payload_keys(fn.name, payload, SIGNATURE_BUS_on[e_type].payload);

                fn( payload );
            }
            catch (err) {
if(SIGNATURE_BUS_on[e_type]) BUS.assert_handler_payload_keys(fn.name, payload, SIGNATURE_BUS_on[e_type].payload);
                console.error(`[${MODULE_OUT+caller}] handler failed for "${e_type}"`, err);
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
        for(let {            e_type , payload , ts } of backlog) {
if(log_this) log(MODULE_OUT+caller+"("+e_type+")", LBB+lf3);
            try { notify_ev( e_type , payload , ts ); }
            catch( err ) {
                console.error(`[${MODULE_OUT+caller}] handler failed for "${e_type}"`, err);
            }
        }
    }
    if( eOOB_caller ) {
if(tag_OOB) log("%c CLEARED: \t%c"+eOOB_caller.replace(/ /," 🚧 "), LBB+lb6,LBB+lf6);
        eOOB_caller = "";
    }
};
/*}}}*/
//}}}
// 🟡 SUSPEND       ● suspend   ● resume {{{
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
//🟢 EVENTS {{{
//┌────────────────────────────────────────────────────────────────────────────┐
//│ // SHOULD USE ACTION INSTEAD OF EVENT...?
//│ // OR BOTH ➔ TO BE DECIDED AND DOCUMENTED
//└────────────────────────────────────────────────────────────────────────────┘
//............................................▼.........................
const EVENT_CANCEL                  =   "EVENT_CANCEL"                 ;

const CNTRL_DELETE_NOTE             =   "CNTRL_DELETE_NOTE"            ;
const CNTRL_LAYOUT_NOTES            =   "CNTRL_LAYOUT_NOTES"           ;
const CNTRL_SAVE_NOTE               =   "CNTRL_SAVE_NOTE"              ;
const CNTRL_SELECT_NOTE             =   "CNTRL_SELECT_NOTE"            ;
const CNTRL_STATE_CHANGED           =   "CNTRL_STATE_CHANGED"          ;
const CNTRL_UPDATE_TRASH            =   "CNTRL_UPDATE_TRASH"           ;

const N_ARRAY_ADD                   = "N_ARRAY_ADD"                    ;
const N_ARRAY_DELETE_NOTE           = "N_ARRAY_DELETE_NOTE"            ;
const N_ARRAY_EMPTY_TRASH           = "N_ARRAY_EMPTY_TRASH"            ;
const N_ARRAY_EXPORT_BUFFER         = "N_ARRAY_EXPORT_BUFFER"          ;
const N_ARRAY_IMPORT_BUFFER         = "N_ARRAY_IMPORT_BUFFER"          ;
const N_ARRAY_UPDATE                = "N_ARRAY_UPDATE"                 ;
const N_ARRAY_UPDATED               = "N_ARRAY_UPDATED"                ;

const N_FETCH_DOWNLOAD              = "N_FETCH_DOWNLOAD"               ;
const N_FETCH_NOTES_LOADED          = "N_FETCH_NOTES_LOADED"           ;
const N_FETCH_REQUEST_UPLOAD        = "N_FETCH_REQUEST_UPLOAD"         ;
const N_FETCH_STATUS                = "N_FETCH_STATUS"                 ;

const VIEW_CHECK_INPUT_EMPTY_STATE  =    "VIEW_CHECK_INPUT_EMPTY_STATE";
const VIEW_EXPORT_REPORT            =    "VIEW_EXPORT_REPORT"          ;
const VIEW_INIT_INPUT_PLACEHOLDER   =    "VIEW_INIT_INPUT_PLACEHOLDER" ;
const VIEW_RESUME_EDITING_INDEX     =    "VIEW_RESUME_EDITING_INDEX"   ;
const VIEW_START_EDITING            =    "VIEW_START_EDITING"          ;
const VIEW_STOP_EDITING             =    "VIEW_STOP_EDITING"           ;

const VIEW_DELETE_NOTE_AT_INDEX     =    "VIEW_DELETE_NOTE_AT_INDEX"   ;//TODO
const VIEW_ONCLICK_CHECK            =    "VIEW_ONCLICK_CHECK"          ;//TODO
const VIEW_ONCLICK_SAVE             =    "VIEW_ONCLICK_SAVE"           ;//TODO

const VINPUT_LOAD_AND_SYNC          =  "VINPUT_LOAD_AND_SYNC"          ;
const VINPUT_SYNC_N_ARRAY_INDEX     =  "VINPUT_SYNC_N_ARRAY_INDEX"     ;

const EVENTS =                      {    EVENT_CANCEL

                                    ,    CNTRL_DELETE_NOTE
                                    ,    CNTRL_LAYOUT_NOTES
                                    ,    CNTRL_SAVE_NOTE
                                    ,    CNTRL_SELECT_NOTE
                                    ,    CNTRL_STATE_CHANGED
                                    ,    CNTRL_UPDATE_TRASH

                                    ,  N_ARRAY_ADD
                                    ,  N_ARRAY_DELETE_NOTE
                                    ,  N_ARRAY_EMPTY_TRASH
                                    ,  N_ARRAY_EXPORT_BUFFER
                                    ,  N_ARRAY_IMPORT_BUFFER
                                    ,  N_ARRAY_UPDATE
                                    ,  N_ARRAY_UPDATED

                                    ,  N_FETCH_DOWNLOAD
                                    ,  N_FETCH_NOTES_LOADED
                                    ,  N_FETCH_REQUEST_UPLOAD
                                    ,  N_FETCH_STATUS

                                    ,     VIEW_CHECK_INPUT_EMPTY_STATE
                                    ,     VIEW_DELETE_NOTE_AT_INDEX
                                    ,     VIEW_EXPORT_REPORT
                                    ,     VIEW_INIT_INPUT_PLACEHOLDER
                                    ,     VIEW_ONCLICK_CHECK
                                    ,     VIEW_ONCLICK_SAVE
                                    ,     VIEW_RESUME_EDITING_INDEX
                                    ,     VIEW_START_EDITING
                                    ,     VIEW_STOP_EDITING

                                    ,   VINPUT_LOAD_AND_SYNC
                                    ,   VINPUT_SYNC_N_ARRAY_INDEX
                                    };
//}}}
//🔵 STATES {{{
const STATE1_IDLE                   = "STATE1_IDLE"     ;
const STATE2_EDITING                = "STATE2_EDITING"  ;
const STATE3_SAVING                 = "STATE3_SAVING"   ;
const STATE4_DELETING               = "STATE4_DELETING" ;

const STATES =                      {  STATE1_IDLE
                                    ,  STATE2_EDITING
                                    ,  STATE3_SAVING
                                    ,  STATE4_DELETING
                                    };
//}}}
//🟣 STRINGS {{{
const TRASHED_NOTE_HEADER           = "TRASHED NOTE"    ;

// VIEW
const BUTTON_EXPORT_NAME            = "Export → 📝";
const BUTTON_EXPORT_TITLE           = "Export Notes\nto Clipboard";
const BUTTON_IMPORT_NAME            = "↓ Import ↑";
const BUTTON_IMPORT_TITLE           = "Import Notes\npasted in Input\n▲ above";
const BUTTON_PURGE_NAME             = "No Deleted Notes";
const BUTTON_PURGE_TITLE            = "▲ Import Deleted Notes";
const PLACEHOLDER_CREATE_PROMPT     = "Type your note here...";
const PLACEHOLDER_EXPORT_REPORT     = "\n" + "{count}Notes\n" + "have been exported\n" + "into the clipboard";
const PLACEHOLDER_IMPORT_PROMPT     = "\n" + "Paste all Notes to import here...";
const PLACEHOLDER_IMPORT_REPORT     = "\n" + "{count}Notes\n" + "have been imported\n" + "from the clipboard";
const STATUS_LINE_TITLE             = "Click: brighter — bigger — dimmer";


const STRINGS  =                    {  TRASHED_NOTE_HEADER
    // VIEW
    ,                                  BUTTON_EXPORT_NAME
    ,                                  BUTTON_EXPORT_TITLE
    ,                                  BUTTON_IMPORT_NAME
    ,                                  BUTTON_IMPORT_TITLE
    ,                                  BUTTON_PURGE_NAME
    ,                                  BUTTON_PURGE_TITLE
    ,                                  PLACEHOLDER_CREATE_PROMPT
    ,                                  PLACEHOLDER_EXPORT_REPORT
    ,                                  PLACEHOLDER_IMPORT_PROMPT
    ,                                  PLACEHOLDER_IMPORT_REPORT
    ,                                  STATUS_LINE_TITLE

                                    };
//}}}
//  🚧 BUS TEST ISSUE ● handler   ● payload {{{
/* eslint-disable quotes */
/* eslint-disable no-useless-computed-key */
//┌────────────────────────────────────────────────────────────────────────────┐
//│ TODO INLINE MODULES-HANDLER SIGNATURE INTO SOME TEST-SUITE JSON
//└────────────────────────────────────────────────────────────────────────────┘
//  SIGNATURE_BUS_on {{{
//t SIGNATURE_BUS_on = [ ];
let SIGNATURE_BUS_on = { };
//}}}
/*● assert_handler_payload_keys {{{*/
let assert_handler_payload_keys = function(handler="unknown handler", payload=undefined, keys=[])
{
// ⚠ {{{
let caller = "assert_handler_payload_keys";
if(log_this) log(MODULE_IN+caller+"( "+handler+" )", LBB);
//}}}
    let failed
        = (typeof payload != "object")
        ? 'typeof payload != "object"'
        : "";

    let checked = "";
    if( Array.isArray( payload ) )
    {
        failed  = 'typeof payload == "Array"';
        checked = " payload=["+payload.length+"]";
    }
    else {
        for(let k=0; !failed && k < keys.length; ++k)
        {
            let key
                = keys[k] ;
            failed
                = (typeof payload[  key  ] == "undefined")
                ? 'typeof payload['+key+'] == "undefined"'
                :  "";
            checked += "\t"+key;
        }
    }
    if( failed ) {
        log_bus_on_payload_issue(handler, payload, failed);
        return false;
    }
    else {
if(log_this || verbose)
        log(MODULE_IN+caller+"%c "+(handler || "anonymous").padStart(32)+"%c"+checked
                 , lf5       ,lf9          ,lf3                                      );
        return true;
    }
};
/*}}}*/
/*_ log_bus_on_handler_issue {{{*/
let log_bus_on_handler_issue = function(bus_event, handler)
{
    log("%c❌ BUS EVENT HANDLER ISSUE %c"+bus_event, LBB,lb0+lf4);
    let keys = Object.keys( SIGNATURE_BUS_on );
    for(let i=0;  i < keys.length; ++i)
    {
      //let bhp = SIGNATURE_BUS_on[i];
        let key =   keys[i];
        let bhp = { key , ...SIGNATURE_BUS_on[key] };
        if( bhp.bus_event == bus_event)
        {
            log_bus_handler_payload( bhp );
            log("%c handler : %c"+ JSON.stringify( handler ) , lb2    , lb0+lf8);
            return;
        }
    }
    log("*** bus_event=["+bus_event+"] NOT FOUND ***");
};
/*}}}*/
/*_ log_bus_on_payload_issue {{{*/
let log_bus_on_payload_issue = function(handler, payload, failed)
{
    log("%c❌ BUS HANDLER PAYLOAD ISSUE %c"+handler+"%c"+failed
        ,LBB                           ,lbB+lb0+lf9     ,lbB+lb2);
    let keys = Object.keys( SIGNATURE_BUS_on );
    for(let i=0;  i < keys.length; ++i)
    {
        let key =   keys[i];
        let bhp = { key , ...SIGNATURE_BUS_on[key] };
        if( bhp.handler == handler)
        {
            log_bus_handler_payload( bhp );
            let pargs = Object.keys(payload).length;
            log("%c ("+pargs+") args: %c"+ js_log.ellipsis(JSON.stringify( payload ), 128), lb2, lb0+lf3);
js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
            break;
        }
    }

//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
};
/*}}}*/
/*_ log_bus_handler_payload {{{*/
let log_bus_handler_payload = function(bhp)
{
  //log(        "%c event   : %c"+ bhp.bus_event.padEnd(32), lb0+lf2, lb0+lf4);
  //log(        "%c handler : %c"+ bhp.handler  .padEnd(32), lb0+lf2, lb0+lf5);
  //log(        "%c payload : %c"+ bhp.payload             , lb0+lf2, lb0+lf3);
    log(        "%c event   : %c"+ bhp.key      .padEnd(32), lb0+lf2, lb0+lf4);
    log(        "%c handler : %c"+ bhp.handler  .padEnd(32), lb0+lf2, lb0+lf5);
    log(        "%c payload : %c"+ bhp.payload             , lb0+lf2, lb0+lf3);
};
/*}}}*/
/* eslint-enable  no-useless-computed-key */
/* eslint-enable  quotes */
//}}}
/*⚫ API {{{*/
return { name: "BUS"

    ,    EVENTS  , ...EVENTS
    ,    STATES  , ...STATES
    ,    STRINGS , ...STRINGS

    ,    on
    ,    once
    ,    emit
    ,    emit_OOB

    ,    suspend
    ,    resume

    ,    clear

    ,    get_session_time : () => session_time

    // TEST
    ,    get SIGNATURE_BUS_on() { return SIGNATURE_BUS_on; }
    ,    assert_handler_payload_keys
    ,    log_bus_on_handler_issue
    ,    log_bus_on_payload_issue

    // DEBUG
    , get listeners()    { return listeners; }
    , set verbose  (val) { verbose =    val; }
    , get verbose  ()    { return   verbose; }
    , log_listeners

    , get tag_this()     { return tag_this; }
    , set tag_this(val)  { tag_this  = val; }
};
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
│  use ▲▲▲ to unsubscribe   ▲▲ will be called
│                           to notify e_type events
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
