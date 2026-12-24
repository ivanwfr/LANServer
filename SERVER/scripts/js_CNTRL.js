//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_CNTRL.js        ● $APROJECTS/LANServer/SERVER     ● _TAG (261223:14h:41)
//└────────────────────────────────────────────────────────────────────────────┘
/*{{{ DOC ● Leo AI
//┌────────────────────────────────────────────────────────────────────────────┐
//│ Here is a minimal, clutter-free implementation of
//│ a State Machine using an **IIFE** pattern:
//│
//│ It uses a finite state machine table where each
//│ state defines allowed transitions, target next states,
//│ and optional async side-effects (like calls to `MODEL` or `GUI`)
//└────────────────────────────────────────────────────────────────────────────┘
//┌────────────────────────────────────────────────────────────────────────────┐
//│ LIST OF `BUS.on` HANDLED MESSAGES:
//│ ● CNTRL_SELECT_NOTE
//│ ● CNTRL_SAVE_NOTE
//│ ● CNTRL_DELETE_NOTE
//└────────────────────────────────────────────────────────────────────────────┘
}}}*/
// ⚠ IMPORT {{{

// eslint-disable no-unused-vars */
// eslint-disable object-shorthand */
// eslint-disable dot-notation */

/* exported CNTRL       */
/* globals  BUS         */
/* globals  MODEL       */
/* globals  N_ARRAY     */
/* globals  VBOX        */
/* globals  VFOLD       */
/* globals  VIEW        */
/* globals  js_LINK     */
/* globals  js_log      */
import {    BUS         } from "./js_BUS.js"
import {    MODEL       } from "./js_MODEL.js"
import {    N_ARRAY     } from "./js_NOTES.js"
import {    VBOX        } from "./js_VBOX.js"
import {    VFOLD       } from "./js_VFOLD.js"
import {    VIEW        } from "./js_VIEW.js"
import {    js_LINK     } from "./js_LINK.js"
import {    js_log      } from "./js_log.js"

//}}}
let CNTRL     = (function() {
// ⚠ INTERN log {{{
const MODULE = "🟠%cCNTRL\t";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register({ module_name: "CNTRL"
                , module_num : 3
                , log_this_fn: (state) => log_this = state
                , tag_this_fn: (state) => tag_this = state });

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

let LBB = lbB+lb0+lf3+"; border: 1px solid #840;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       CNTRL_STATE_CHANGED
      ,       CNTRL_SELECT_NOTE
      ,       CNTRL_SAVE_NOTE
      ,       CNTRL_DELETE_NOTE
      } = BUS.EVENTS;

//}}}
// ⚠ INTERN BUS STATES {{{
const {       STATE1_IDLE
      ,       STATE2_EDITING
      ,       STATE3_SAVING
      ,       STATE4_DELETING
      } = BUS.STATES;

//}}}
// 🟤 SM TRANSITION {{{
//    SM_STATE1_IDLE {{{
const SM_STATE1_IDLE    = {
//  CNTRL_SELECT_NOTE    ➔ [  STATE2_EDITING  ] {{{
   [CNTRL_SELECT_NOTE]:        (payload) => {
        changeState(CNTRL_SELECT_NOTE,          STATE2_EDITING  ,               payload);

    },
//}}}
//   CNTRL_SAVE_NOTE     ➔ [  STATE3_SAVING   ] ➔ await ➔ [STATE1_IDLE] {{{
    [CNTRL_SAVE_NOTE]:   async (payload) => {

        changeState(CNTRL_SAVE_NOTE, STATE3_SAVING);
        let savedNote = await MODEL.save( payload );

        changeState(CNTRL_SAVE_NOTE, STATE1_IDLE, savedNote);
    },
    //}}}
//   CNTRL_DELETE_NOTE   ➔ [  STATE4_DELETING ] ➔ await ➔ [STATE1_IDLE] {{{
    [CNTRL_DELETE_NOTE]: async (payload) => {

        changeState(CNTRL_DELETE_NOTE, STATE4_DELETING, payload);
        await MODEL.remove( payload );

        changeState(CNTRL_DELETE_NOTE, STATE1_IDLE);
    }
    //}}}
};
//}}}
//    SM_STATE2_EDITING {{{
const SM_STATE2_EDITING = {
//   CNTRL_SELECT_NOTE   --------------------------➔ [STATE2_EDITING] ... possibly same or other notes_table entry {{{
    [CNTRL_SELECT_NOTE]:       (payload) => {

        changeState(CNTRL_SELECT_NOTE, STATE2_EDITING, payload);

    },
    //}}}
//   CNTRL_SAVE_NOTE     ➔ [await STATE3_SAVING]   ➔ [STATE2_EDITING] {{{
    [CNTRL_SAVE_NOTE]:   async (payload) => {

        changeState(CNTRL_SAVE_NOTE, STATE3_SAVING, payload);
        await MODEL.save( payload );

        payload = { id: -1 , content: "" , msg: "NOTE SAVED: RESUME EDITING" };
        changeState(CNTRL_SAVE_NOTE  , STATE2_EDITING, payload);
    },
    //}}}
//   CNTRL_DELETE_NOTE   ➔ [await STATE4_DELETING] ➔ [STATE2_EDITING] {{{
    [CNTRL_DELETE_NOTE]: async (payload) => {

        changeState(CNTRL_DELETE_NOTE, STATE4_DELETING, payload);
        await MODEL.remove( payload );

        payload = { id: -1 , content: "" , msg: "NOTE DELETED: RESUME EDITING" };
        changeState(CNTRL_DELETE_NOTE, STATE2_EDITING , payload);
    }
    //}}}
};
//}}}
//    SM_STATE3_SAVING {{{
//    SM_STATE3_SAVING() ➔ [LOCK EVENT TRANSITION] {{{
const SM_STATE3_SAVING = () => {
// ⚠ {{{
let caller = "SM_STATE3_SAVING";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    // Lock actions during network/persistence calls
};
//}}}
//}}}
//    SM_STATE4_DELETING {{{
//    SM_STATE4_DELETING()➔[LOCK EVENT TRANSITION] {{{
const SM_STATE4_DELETING = () => {
// ⚠ {{{
let caller = "SM_STATE4_DELETING";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    // Lock actions during network/persistence calls
};
//}}}
//}}}
//    SM_STATES {{{
//    SM_STATES {{{
const SM_STATES
    = {   STATE1_IDLE    :    SM_STATE1_IDLE      // CNTRL_SELECT_NOTE CNTRL_SAVE_NOTE CNTRL_DELETE_NOTE
        , STATE2_EDITING :    SM_STATE2_EDITING   // CNTRL_SELECT_NOTE CNTRL_SAVE_NOTE CNTRL_DELETE_NOTE
        , STATE3_SAVING  :    SM_STATE3_SAVING    // ❌ no supported action
        , STATE4_DELETING:    SM_STATE4_DELETING  // ❌ no supported action
    };

let crnt_state_key  = STATE1_IDLE;

let get_state_num = function(state)
{
    return 1+ Object.keys  ( SM_STATES ).indexOf( state ); // return 0 when not found
};

let get_action_num = function(action)
{
    return 1+ Object.keys  (BUS.EVENTS).indexOf( action ); // return 0 when not found
};
//}}}
//}}}
//● transition  ● CURRENT STATE ➔ ACTION ➔ RESULTING STATE {{{
//┌────────────────────────────────────────────────────────────────────────┐
//│ INTENT TO TRIGGER A TRANSITION BASED ON A USER ACTION
//│ @param {string} actionName
//│ @param    {any} payload
//└────────────────────────────────────────────────────────────────────────┘

//t transition = function(actionName, payload)
let transition = function(            payload)
{
    let actionName    = payload.actionName;
    let stateRules    = SM_STATES [ crnt_state_key ];
    let actionHandler = stateRules[ actionName    ];
//{{{
let caller = "transition";
if(log_this) log(MODULE+   caller+": %c FROM: "+           crnt_state_key +"%c ON: "+js_log.stringify(actionName)
                 ,LBB               ,lbB+lbX[get_state_num(crnt_state_key)],lbB);
//(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
if(log_this) {
    log("%c● called_by.:\t%c" + get_src_link()                                                           , lf3,lb0);
    log("%c● actionName:\t%c["+ actionName                        +"]"                                   , lf3,lb1);
    log("%c● payload...:\t%c["+ ellipsis(JSON.stringify(payload)) +"]"                                   , lf3,lb3);
    log("%c"+("                 crnt_state_key"    ).padStart(32) +"%c"+             crnt_state_key        , lf3,lb8);
    log("%c"+(" STATE_TRANS["+  crnt_state_key +"]").padStart(32) +"%c"+ SM_STATES [ crnt_state_key ]?.name, lf3,lb8);
    log("%c"+("  stateRules["+  actionName    +"]").padStart(32) +"%c"+ stateRules[ actionName    ]?.name, lf3,lb8);
    log("%c"+("                 actionHandler"    ).padStart(32) +"%c"+             actionHandler  ?.name, lf3,lb8);
}
//}}}

    if(typeof actionHandler === "function")
    {
        actionHandler( payload );
    }
    else {
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
        log(`%c Action "${actionName}" is invalid in state "${crnt_state_key}".`, lbB+lb2);
    }
};
//}}}
//● changeState ● NEW STATE + PAYLOAD {{{
//┌────────────────────────────────────────────────────────────────────────────┐
//│ HELPER TO SAFELY TRANSITION AND NOTIFY SUBSCRIBERS
//└────────────────────────────────────────────────────────────────────────────┘
let changeState = function(actionName, newState, payload = {}) {
// ⚠ {{{
let caller = "CNTRL.changeState";
if(log_this) log(MODULE+caller+"%c from "+crnt_state_key+"%c to "+newState, LBB, lbB+lbX[get_state_num(crnt_state_key)], lbB+lbX[get_state_num(newState)]);
if(log_this) {
    log("%c● called_by....:\t%c" + get_src_link()                        , lf3,lb0);
    log("%c● crnt_state_key:\t%c["+ crnt_state_key                     +"]", lf3,lb1);
    log("%c● payload......:\t%c["+ ellipsis(JSON.stringify(payload)) +"]", lf3,lb3);
    log("%c● newState.....:\t%c["+ newState                          +"]", lb3,lb2);
}
//}}}
    crnt_state_key = newState;

    // CONTROLER DIRECT BINDINGS (replaced by BUS messaging)
//  listeners.forEach((listener) => listener( crnt_state_key , payload) );

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ If **ALL LISTENERS of CNTRL_STATE_CHANGED**
    //│ are guarantied not to be using **BUS.emit.on()** notifications,
    //│ *js_CNTLR* can use **BUS.on_OOB** to **bypass**
    //│ *guarded pending process* for *REAL-TIME STATE RENDERING*.
    //└────────────────────────────────────────────────────────────────────────┘

    BUS.emit_OOB(CNTRL_STATE_CHANGED, { cntrl_state: crnt_state_key , ...payload } , caller);   // BUS STATE-CHANGE LISTENERS
if(tag_this) changeStateLog(crnt_state_key, actionName,   payload);
};
//}}}
/*_ changeStateLog {{{*/
let changeStateLog = function(state, action, payload)
{
    let state_num  = get_state_num ( state  );

    let action_num = get_action_num( action );

    let id
        = (typeof payload == "object")
        ? (       payload.id || payload.index)
        :         payload.toString()
    ;
    action = (action+(id ? " [id "+id+"]" : "")).padEnd(32);

if(tag_this) {
    log(MODULE+" "+"%c"+b_X[(action_num % 10)]+" "+action+"%c"+b_X[state_num]+" "+state
        , LBB      ,lbB                                   ,lbB                         );
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
}

if(log_this)
    log("%c● payload.....:\t%c["+ ellipsis(JSON.stringify(payload)) +"]", lf3,lb1);
};
/*}}}*/
//}}}
/* 🔴 BOOTSTRAP ORDER SEQUENCE {{{
 | ONLOAD ORDER       | RESHAPING THE DOM         |
 |--------------------|---------------------------|
 |1 ◯  **CNTRL**      | ONLOAD ORDER              |
 |2 🟤 **VBOX**       | *TEXT*      to *BOX*      |
 |3 🔴 **js_LINK**    | *URL*       to *HTML*     |
 |4 🟠 **VFOLD**      | open-close   DETAILS      |
 |4 🟡 **VIEW**       | GUI-EVENTS   CNTRL-EVENT  |
 |5 🟢 **N_ARRAY**    | *MODEL* DATA       SOURCE |
 |6 🟣 **MODEL**      | *MODEL* STORAGE  FETCHING |
}}}*/
// 🟠 LOAD  ● onDOMContentLoaded {{{
/*● onDOMContentLoaded {{{*/
let onDOMContentLoaded = function(e)
{
// ⚠ log {{{
js_log.load_logging_modules();
let caller = "onDOMContentLoaded";
if(tag_this || BUS.tag_this) log(MODULE+caller+" 🚀", LBB);
//}}}

    // SETUP HELPER MODULES LOAD MESSAGES CHAIN
let on_done_event = "BOOTSTRAP";
    on_done_event = load_next_module(on_done_event,   VBOX                         , e);
    on_done_event = load_next_module(on_done_event,   js_LINK                      , e);
    on_done_event = load_next_module(on_done_event,   VFOLD                        , e);
    on_done_event = load_next_module(on_done_event,   VIEW                         , e);
    on_done_event = load_next_module(on_done_event,   N_ARRAY                      , e);
    on_done_event = load_next_module(on_done_event,   MODEL                        , e);
    /*...........*/ load_next_module(on_done_event, { name: "CNTRL" , onload , last:true }, e);

    // TRIGGER THE LOAD SEQUENCE
    BUS.emit("BOOTSTRAP", { next_trace_msg: "✅ CONTROLLER BOOTSTRAP STARTING" });

};
/*}}}*/
/*_ load_next_module {{{*/
let load_off_array   = [];
let load_next_step   =  0;
let load_next_module = function(on_done_event, next_loader, e)
{
    let next_done_event = next_loader.name+"_onload_done";

    load_next_step += 1;

    let next_trace_msg
        = load_next_step+" ✓ "+b_X[load_next_step % 10]+" "+next_done_event;

    let off
        = BUS.on( on_done_event
                , (payload) => {
if(tag_this || BUS.verbose) log(MODULE+"%c\t"+payload.next_trace_msg, lf5,lf9);
                    requestAnimationFrame(() => {
                        next_loader.onload(e);
                        if(!next_loader.last )
                            BUS.emit(next_done_event, { next_trace_msg });
                    });
                }
                , "🚀 BOOTSTRAP"
                ); // substitute for this anonymous function name

    load_off_array.push( off );

    return next_done_event;
};
/*}}}*/
/*_ onload {{{*/
let onload = function()
{
// ⚠ log {{{
let caller = "onload";
if(tag_this || BUS.tag_this) log(MODULE+caller+" 🚀", LBB);
//}}}

    //┌───────────────────────────────────────────────────────────────────────────┐
    //│ BUS UNSUSCRIBE BOOTSTRAP NEXT_DONE_EVENT LISTENERS
    //└───────────────────────────────────────────────────────────────────────────┘
     load_off_array.forEach((off) => off());

    //┌───────────────────────────────────────────────────────────────────────────┐
    //│ SUBSCRIBE TO CONTROLLER STATE TRANSITION MESSAGES
    //└───────────────────────────────────────────────────────────────────────────┘
    BUS.on(CNTRL_SELECT_NOTE, transition, [ "actionName"         ]);
    BUS.on(CNTRL_SAVE_NOTE  , transition, [ "actionName"         ]);
    BUS.on(CNTRL_DELETE_NOTE, transition, [ "actionName", "index"]);

};
/*}}}*/
//}}}
// PUBLIC   ● onload ● transition {{{
return { name: "CNTRL"
    ,    onDOMContentLoaded
    ,    onload
    ,    transition
//  ,    subscribe
    ,    SM_STATES
};
//}}}
})();
// EXPORT ● Bootstrap {{{
export { CNTRL }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . CNTRL = CNTRL;
document.addEventListener("DOMContentLoaded", CNTRL.onDOMContentLoaded);
//cument.addEventListener("DOMContentLoaded", CNTRL.onload);
//cument.addEventListener("readystatechange", CNTRL.onload);
//}}}
