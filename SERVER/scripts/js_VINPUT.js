//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_VINPUT.js     ● $APROJECTS/LANServer/SERVER       ● _TAG (261225:19h:42)
//└────────────────────────────────────────────────────────────────────────────┘
// ⚠ IMPORT {{{

//┌────────────────────────────────────────────────────────────────────────────┐
//│ 🖥 GUI VIEW
//├────────────────────────────────────────────────────────────────────────────┤
//│ ● CNTRL       . onload
//│ └ ● VIEW      . onload
//│   └ ● VIEW    . add_notes_DETAILS
//│     └ ● VINPUT. add_notes_GUI
//└────────────────────────────────────────────────────────────────────────────┘

/* exported VINPUT      */
/* globals  BUS         */ //  CNTRL HELPER
/* globals  N_ARRAY     */
/* globals  VIEW        */
/* globals  js_log      */
/* globals  js_store    */
/* globals  js_ticker   */
import {    BUS         } from "./js_BUS.js"
import {    N_ARRAY     } from "./js_NOTES.js"
import {    VIEW        } from "./js_VIEW.js"
import {    js_log      } from "./js_log.js"
import {    js_store    } from "./js_store.js"
import {    js_ticker   } from "./js_ticker.js"

//}}}
let VINPUT = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🔴VINPUT\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register({ module_name: "VINPUT"
                , module_num : 0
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

let LBB = lbB+lf2+"; background-color: #000; border: 3px inset #800;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       VIEW_CHECK_INPUT_EMPTY_STATE
      ,       VIEW_INIT_INPUT_PLACEHOLDER
      ,       VIEW_RESUME_EDITING_INDEX
      ,       VIEW_START_EDITING
      ,       VIEW_STOP_EDITING
      ,       VINPUT_LOAD_AND_SYNC
      ,       VINPUT_SYNC_N_ARRAY_INDEX
      } = BUS.EVENTS;
//}}}
// UI {{{
/*🟤 add_notes_GUI {{{*/
/*{{{*/
let input;
let notes_DIV;

/*}}}*/
let add_notes_GUI = function(args)
{
    input        = args.note_input_TA;
    notes_DIV    = args.notes_DIV    ;

    // RESUME PREV-SESSION UNSAVED NOTE
    BUS.on(VINPUT_LOAD_AND_SYNC        , input_load_localStorage, ["nArray"]);
    BUS.on(VINPUT_SYNC_N_ARRAY_INDEX   , input_resume_editing   , ["nArray"]);

    // LISTEN TO USER AND CODE INPUT
    VINPUT_TA.on(   input , input_listener);

    // MONITOR TEXTAREA LAYOUT CHANGES
    layout_observe( input );
};
/*}}}*/
/*🔴 input_listener {{{*/
let  input_listener = function(e)
{
// ⚠  {{{
let caller = "input_listener";
//(tag_this) console_clear("VINPUT."+caller);
if(tag_this) log(MODULE+caller+"%c TYPE "+ e.type, LBB,lb0);
//}}}
    let input_value = input.value.trim();
try {
    // 1. SOME CONTENT  => HIGHLIGHTT CURRENT STATE {{{
    if( input_value ) {
        // 🟤 IGNORE TRIMMING   ● return ● ignore blank header and trailer changes {{{
        let oldValue = e.detail.oldValue.trim();
        let newValue = e.detail.newValue.trim();
        if( newValue == oldValue) {
// ⚠ {{{
if(tag_this) log("IGNORE TRIMMING");
//}}}
            return;
        }
        //}}}
        // 🟠 FIRST USER INPUT ● show placeholder {{{
        if(  !e.detail.oldValue
           || VIEW.is_input_auto_insert_prefix()
          ) {
// ⚠ {{{
if(tag_this) log("🟠 FIRST USER INPUT ● show placeholder");
//}}}
//          TODO
//          VIEW.init_input_placeholder();
            BUS.emit(VIEW_INIT_INPUT_PLACEHOLDER);
        }
        //}}}
        // 🔴 ENTER EDIT-MODE   ● input content changed {{{
        if((newValue != oldValue) && !input.classList.contains("edit"))
        {
// ⚠ {{{
if(tag_this) log("🔴 ENTER EDIT-MODE ● input_value changed");
if(log_this) log( "● FROM ["+oldValue+"]\n"
                + "● TO   ["+newValue+"]");
//}}}
          //js_ticker.changeInterval( VIEW.TICKER_EDIT_INTERVAL_MS );
          //input.classList.add("edit");
          //VIEW.poll_start_editing();
            BUS.emit(VIEW_START_EDITING, { reason: "TEXT CHANGED" , text: input_value });
        }
        //}}}
        // ⚫ AUTO-PREFIX       ● toggle input dimmed {{{
        let         is_dimmed  = input.classList.contains("auto_insert_prefix");
        let  should_be_dimmed  = VIEW.is_input_auto_insert_prefix() ;
        if(  should_be_dimmed != is_dimmed) {
// ⚠ {{{
if(tag_this) log("⚫ AUTO-PREFIX ● should_be_dimmed: "+should_be_dimmed);
//}}}
            input.classList.toggle("auto_insert_prefix", should_be_dimmed);
        }
        //}}}
    }
    //}}}
    // 2. INPUT CLEARED => RESET TO IDLE {{{
    else if( input.classList.contains("edit") ) {
// ⚠ {{{
if(tag_this) log("INPUT CLEARED => RESET TO IDLE");
//}}}
      //VIEW.poll_stop_editing("INPUT CLEARED", input_value);
        BUS.emit(VIEW_STOP_EDITING     , { reason: "INPUT CLEARED", text: input_value });
        reset_input("input_listener: ❌input empty");
    }
    //}}}
}
finally {
    BUS.emit(VIEW_CHECK_INPUT_EMPTY_STATE, { input_value });
    input_listener_SYNC_N_ARRAY_INDEX();
}
};
/*}}}*/
/*🟠 input_listener_SYNC_N_ARRAY_INDEX {{{*/
//{{{
const INPUT_COOLDOWN_INTERVAL_MS = 1000;
let   last_input_event_time = 0;
//}}}
let input_listener_SYNC_N_ARRAY_INDEX = function()
{
// ⚠ log {{{
let caller = "input_listener_SYNC_N_ARRAY_INDEX";
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SYNC WITH SAVED NOTE ● *AFTER-COOLDOWN-SINCE-PREV-INPUT*
    //└────────────────────────────────────────────────────────────────────────┘
    let this_input_event_time = performance.now();
    if((this_input_event_time - last_input_event_time)  > INPUT_COOLDOWN_INTERVAL_MS)
    {
if(tag_this) log(MODULE+caller+"%c"+input.value, LBB, lf4);
        last_input_event_time = this_input_event_time;
        BUS.emit(VINPUT_SYNC_N_ARRAY_INDEX, { nArray: N_ARRAY.get_nArray() });
    }
};
/*}}}*/
/*  CLEAR   ● reset_input {{{*/
let reset_input = function(_caller)
{
// ⚠ log {{{
let caller = "reset_input";
if(tag_this) log(MODULE+caller+"%c"+ (_caller ? (" ← "+_caller) : ""), LBB+lf8, lb0);
//}}}

    // CLASS *edit* MAY BE USED AS A DEBOUNCE GUARD
    input.classList.remove("edit"              );
    input.classList.remove("auto_insert_prefix");

    // CLEAR TEXTAREA CONTENT
    input.dataset.content = input.value; // backup, not used yet...

    // slowing down js_ticker watch
    js_ticker.changeInterval( VIEW.TICKER_IDLE_INTERVAL_MS );

    // value setter may trigger notifications
    VINPUT_TA.value       = "";

    // Clear localStorage
    input_clear_localStorage( caller );
};
/*}}}*/
//}}}
// STORAGE CONTENT ● save load {{{
let input_storage_key;
/*_ input_clear_localStorage {{{*/
let input_clear_localStorage = function(_caller)
{
// ⚠ log {{{
let caller = "input_clear_localStorage";
if(tag_this) log(MODULE+caller+"%c"+ (_caller ? (" ← "+_caller) : ""), LBB,lb0);
//}}}

    if(!input_storage_key) input_storage_key = get_input_storage_key();

    localStorage.removeItem( input_storage_key );
};
/*}}}*/
/*_ input_save_localStorage ● content => NEXT-SESSION localStorage {{{*/
let input_save_localStorage = function(_caller)
{
// ⚠ log {{{
let caller = "input_save_localStorage";
if(tag_this) log(MODULE+caller+"%c"+ (_caller ? (" ← "+_caller) : ""), LBB,lb0);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}

    if( VIEW.is_input_auto_insert_prefix() ) return;

    // STORE CURRENT INPUT CONTENT (WILL BE RESTORED BY NEXT RELOAD)
    if(!input_storage_key) input_storage_key = get_input_storage_key();

    let text = input.value.trim();
    if( text ) {
        let stored  = localStorage.getItem( input_storage_key ) || "";
        if( stored != text)
            localStorage.setItem( input_storage_key , text);
    }
    // — TAKE THIS OPPORTUNITY TO CLEAR STORAGE FROM A STALE STORED NOTE
    else {
        localStorage.removeItem( input_storage_key );
    }
};
/*}}}*/
/*_ input_load_localStorage ● content <= PREV-SESSION localStorage {{{*/
let input_load_localStorage = function(payload)
{
// ⚠ log {{{
let caller = "input_load_localStorage";
if(tag_this) log(MODULE+caller+"%c SOME LAST INPUT CONTENT ?", LBB,lb0);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ Reload previous session input text
    //│ called by N_FETCH.load_saved_notes_data
    //└────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ NO SAVED INPUT CONTENT FROM PREVIOUS SESSION
    //└────────────────────────────────────────────────────────────────────────┘
    if(!input_storage_key) input_storage_key = get_input_storage_key();
    let text
        = localStorage.getItem( input_storage_key ) || "";

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ DEFAULT TO SCROLL LAST NOTE INTO VIEW
    //└────────────────────────────────────────────────────────────────────────┘
    if(!text) {
        VIEW.note_scrollIntoView();
        reset_input(caller+": no previous session unsaved text");
        return;
    }

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RELOAD UNCOMMITED INPUT CONTENT FROM PREVIOUS SESSION
    //└────────────────────────────────────────────────────────────────────────┘
    VINPUT_TA.value = text;

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RESUME EDITING AN EXISTING NOTE
    //└────────────────────────────────────────────────────────────────────────┘
    if( payload.nArray )
        input_resume_editing( payload );
};
/*}}}*/
/*_ input_resume_editing {{{*/
let input_resume_editing = function(payload)
{
// ⚠ log {{{
let caller = "input_resume_editing";
if(tag_this) log(MODULE+caller+"%c EDITING AN EXISTING NOTE ?", LBB,lb0);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RESUME EDITING AN EXISTING NOTE
    //└────────────────────────────────────────────────────────────────────────┘
    let { nArray } = payload;
    let text = VINPUT_TA.value.trim();
    let index;
    for(index=nArray.length-1; index >= 0; --index)
    {
        let        note = nArray[index];
        if(text == note.text) {
            BUS.emit(VIEW_RESUME_EDITING_INDEX, { index });
            break;
        }
    }

if(log_this) log( text );
};
/*}}}*/
let get_input_storage_key = function() { return "input__"+ js_store.get_page_storage_key(); };
let get_id_wh_storage_key = function() { return "id_wh__"+ js_store.get_page_storage_key(); };
//}}}
// STORAGE LAYOUT ● save load {{{
/*_ layout_observe {{{*/
/* COOLDOWN timeout observer {{{*/
const ID_WH_SAVE_COOLDOWN = 2000;

let   id_wh_save_timeout;
let   resizeObserver;
/*}}}*/
let layout_observe = function(element)
{
// ⚠ log {{{
let caller = "layout_observe";
if(tag_this) log(MODULE+caller+"%c"+ (element.id || element.tagName), LBB,lb0);
//}}}
    // create resizeObserver
    if(!resizeObserver)
    {
        resizeObserver = new ResizeObserver((entries) => {
            for(let entry of entries) {
// ⚠ log {{{
if(log_this) {
    let id_wh = {     id: entry.target.id
        ,          width: entry.contentRect.width
        ,         height: entry.contentRect.height };
    log(`🟤 Element ${id_wh.id} resized to: ${id_wh.width} x ${id_wh.height}`);
}
//}}}
                if( id_wh_save_timeout ) clearTimeout( id_wh_save_timeout );
                    id_wh_save_timeout = setTimeout(layout_save, ID_WH_SAVE_COOLDOWN);
            }
        });
    }
    // add element to observe
    resizeObserver.observe( element );
};
/*}}}*/
/*_ layout_save {{{*/
let layout_save = function()
{

let caller = "layout_save";
if(tag_this) log(MODULE+caller, LBB);

    let id_wh_array
        = [ layout_eval( input     )
          , layout_eval( notes_DIV ) ];

    localStorage.setItem(get_id_wh_storage_key(), JSON.stringify( id_wh_array ));

    id_wh_save_timeout = null;
};
/*}}}*/
/*_ layout_eval {{{*/
let layout_eval = function(el)
{
    let  rect =           el.getBoundingClientRect();
    let id_wh = { id    : el.id
                , width : parseInt( rect.width  )
                , height: parseInt( rect.height ) };
let caller = "layout_eval";
if(tag_this) log(MODULE+caller+`%c ${id_wh.id} size: ${id_wh.width} x ${id_wh.height}`, LBB, lb0);
    return id_wh;
};
/*}}}*/
/*_ layout_load {{{*/
let layout_load = function()
{
let caller = "layout_load";
if(tag_this) log(MODULE+caller, LBB);

    let id_wh_storage_key = get_id_wh_storage_key();

    let val = localStorage.getItem( id_wh_storage_key);
    if(!val) return;
    let  id_wh_array = JSON.parse( val ) || [];

    for(let id_wh of id_wh_array)
    {
        let target = document.querySelector("#"+id_wh.id);
        if( target ) {
            target.style.width  = id_wh.width +"px";
            target.style.height = id_wh.height+"px";
        }
if(log_this) log(`🟤 Element ${id_wh.id} resized to: ${id_wh.width} x ${id_wh.height}`);
    }
};
/*}}}*/
//}}}
//⚠ PUBLIC {{{
return { name: "VINPUT"
    ,    add_notes_GUI

    //┌────────────────────────────────────────────────────────────────────────────┐
    ,    reset_input
    //│ ● called by
    //│
    //└────────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────────┐
    ,   input_save_localStorage
  //,   input_clear_localStorage
    //│ ● called by
    //│
    //└────────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────────┐
    ,   layout_load
    //│ ● called by
    //│
    //└────────────────────────────────────────────────────────────────────────────┘
    ,   get value()    { return    input.value; }
    ,   set value(val) { VINPUT_TA.value = val; }

};
//}}}
})();
let VINPUT_TA = (function() {
    //🟤 DOM textarea {{{
    //┌────────────────────────────────────────────────────────────────────────────┐
    //│ INPUT IO                                                                  🔴
    //└────────────────────────────────────────────────────────────────────────────┘
    // [textarea] gets it value from: on(ta,fn)
    let textarea;
    //}}}
    /*🟤 BY-USER ● text_inputListener {{{*/
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 1. HANDLE USER INPUT (NATIVE HANDLING)
    //└────────────────────────────────────────────────────────────────────────┘
    let text_inputListener = function(e) /* eslint-disable-line no-unused-vars */
    {
        //┌────────────────────────────────────────────────────────────────────────┐
        //│ We don't have "oldValue" in native input events, so we store it
        //│ Actually, we can just use e.target.value and rely on the listener to know the new value.
        //│ But for full parity, let's use a property descriptor to get the old value cleanly.
        //└────────────────────────────────────────────────────────────────────────┘

        //┌────────────────────────────────────────────────────────────────────────┐
        //│ Simpler approach: Just pass the new value and let the listener compare if needed
        //│ OR: Use the descriptor trick for perfect parity.
        //└────────────────────────────────────────────────────────────────────────┘

        //┌────────────────────────────────────────────────────────────────────────┐
        //│ Let's use the descriptor trick for perfect parity (Old/New)
        //└────────────────────────────────────────────────────────────────────────┘
        let currentVal = textarea.value;

        //┌────────────────────────────────────────────────────────────────────────┐
        //│ We need to know what it was before this input event.
        //│ Since 'input' fires *after* the DOM update, we can't get the 'old' value easily
        //│ without a stored reference or a descriptor.
        //└────────────────────────────────────────────────────────────────────────┘

        //┌────────────────────────────────────────────────────────────────────────┐
        //│ EASIEST PURE JS WAY: Just trigger the event with the new value.
        //│ The listener can compare against a stored state if needed.
        //└────────────────────────────────────────────────────────────────────────┘
        notifyChange(textarea.dataset.prevValue || "", currentVal);
        textarea             .dataset.prevValue      = currentVal ;
    };
    /*}}}*/
    //🔴 BY-CODE ● setValue {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 2. HANDLE CODE CHANGES (CENTRALIZED SETTER)
    //└────────────────────────────────────────────────────────────────────────┘
    let setValue = function(val)
    {
        let oldVal = textarea.value;
        if( oldVal === val) return;

        textarea.value = val;

        //┌────────────────────────────────────────────────────────────────────┐
        //│ Update stored prev value for next 'input' event
        //└────────────────────────────────────────────────────────────────────┘
        textarea.dataset.prevValue = val;

        notifyChange(oldVal, val);
    };
    //}}}
    //🟠 UNIFIED ● notifyChange {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ UNIFIED DISPATCH FUNCTION ● Both `USER INPUT` and `CODE CHANGE`
    //└────────────────────────────────────────────────────────────────────────┘
    let notifyChange = function(oldValue, newValue)
    {
        let event = new CustomEvent("text_input:event", {
            bubbles: true,
            detail: { oldValue, newValue }
        });
        textarea.dispatchEvent( event );
    };
    //}}}
    //⚠ PUBLIC SINGLETON {{{
    return { name: "VINPUT_TA"
        //┌──────┬─────────────────────────────────────────────────────────────┐
        //│ SET: │            VINPUT_TA.value = "TEXT";
        //├──────┼─────────────────────────────────────────────────────────────┤
        //│ GET: │ let text = VINPUT_TA.value;
        //└──────┴─────────────────────────────────────────────────────────────┘
        , get value()      { return textarea.value; }
        , set value(val)   { setValue( val ); }
        //┌────────────────────────────────────────────────────────────────────┐
        //│ SUBSCRIBE: ● returns the un-subscribe function
        //└────────────────────────────────────────────────────────────────────┘
        , on: (ta, fn) => { textarea = ta;
            textarea              .addEventListener   ("input", text_inputListener); // centralize
            textarea              .addEventListener   ("text_input:event"     , fn); // redispatch
            return () =>  textarea.removeEventListener("text_input:event"     , fn); // redispatch
        }
    };
    //}}}
})();
//⚠ USAGE EXAMPLE {{{

//    //┌────────────────────────────────────────────────────────────────────────┐
//    //│ Initialize listener
//    //└────────────────────────────────────────────────────────────────────────┘
//    let unsubscribe = VINPUT_TA.on(input, (e) => {
//      console.log(`Value changed: "${e.detail.oldValue}" → "${e.detail.newValue}"`);
//    });

//    //┌────────────────────────────────────────────────────────────────────────┐
//    //│ Change via code (Triggers listener)
//    //└────────────────────────────────────────────────────────────────────────┘
//    VINPUT_TA.value = "Hello World";

//    //┌────────────────────────────────────────────────────────────────────────┐
//    //│ User types in the box (Triggers listener)
//    //│ User types "Test" -> Listener fires: "Hello World" -> "Hello WorldTest"
//    //└────────────────────────────────────────────────────────────────────────┘

//    //┌────────────────────────────────────────────────────────────────────────┐
//    //│ Stop listening
//    //└────────────────────────────────────────────────────────────────────────┘
//    unsubscribe();

//    "}}}
//⚠ EXPORT {{{*/
export { VINPUT }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . VINPUT = VINPUT;
//}}}
