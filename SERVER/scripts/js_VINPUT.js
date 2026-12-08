//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_VINPUT.js     ● $APROJECTS/LANServer/SERVER       ● _TAG (261207:13h:48)
//└────────────────────────────────────────────────────────────────────────────┘
// ⚠ IMPORT {{{

//┌────────────────────────────────────────────────────────────────────────────┐
//│ 🟤 GUI VIEW                               🖥 │
//├────────────────────────────────────────────────────────────────────────────┤
//│ ● CNTRL       . onload
//│ └ ● VIEW      . onload
//│   └ ● VIEW    . add_notes_DETAILS
//│     └ ● VINPUT. add_notes_GUI
//└────────────────────────────────────────────────────────────────────────────┘

/* exported VINPUT      */
/* globals  N_PROXY       */
/* globals  VIEW        */
/* globals  js_log      */
/* globals  js_store    */
/* globals  js_ticker   */
import {    N_PROXY     } from "./js_NOTES.js"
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

js_log.register( { module_name : "VINPUT"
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

let LBB = lbB+lf2+"; background-color: #000; border: 3px inset #800;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// UI {{{
/*🟤 add_notes_GUI {{{*/
/*{{{*/
let input;
let note_DETAILS;
let notes_DIV;
let notes_TABLE;

/*}}}*/
let add_notes_GUI = function(args)
{
//if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
    input        = args.note_input_TA;
    note_DETAILS = args.note_DETAILS ;
    notes_DIV    = args.notes_DIV    ;
    notes_TABLE  = args.notes_TABLE  ;

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ GUI MAY HAVE NOT BEEN READY WHEN CALLED ON BOOTSTRAP
    //│ HANDLE DEFERRED EVENT
    //└────────────────────────────────────────────────────────────────────────┘
    input_load();

    VINPUT_TA.on( input , input_listener);

    layout_peek( input );
};
/*}}}*/
/*🔴 input_listener {{{*/
let input_listener = function(e)
{
// ⚠  {{{
let caller = "input_listener";
//(tag_this) console_clear("VINPUT."+caller);
if(tag_this) log(MODULE+caller+"%c TYPE "+ e.type, LBB,lb0);
//}}}
try {
    // 1. SOME CONTENT  => HIGHLIGHTT CURRENT STATE {{{
    let input_value = input.value.trim();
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
            N_PROXY.show_input_placeholder();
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
            js_ticker.changeInterval( VIEW.AUTO_SAVE_EDIT_INTERVAL_MS );
            input.classList.add("edit");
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
        reset_input("input_listener: ❌input empty");
    }
    //}}}
}
finally {
    input_check_empty_state();
}
};
/*}}}*/
/*_ input_check_empty_state {{{*/
let input_check_empty_state = function()
{
    let nothing_worth_to_copy
        = !input.value
        || VIEW.is_input_auto_insert_prefix();

    note_DETAILS.classList.toggle("empty", nothing_worth_to_copy);
};
/*}}}*/
/*  CLEAR   ● reset_input {{{*/
let reset_input = function(_caller)
{
let caller = "reset_input";
if(tag_this) log(MODULE+caller+"%c"+ (_caller ? (" ← "+_caller) : ""), LBB, lb0);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

    // CLASS *edit* MAY BE USED AS A DEBOUNCE GUARD
    input.classList.remove("edit"              );
    input.classList.remove("auto_insert_prefix");

    // CLEAR TEXTAREA CONTENT
    input.dataset.content = input.value; // backup, not used yet...

    // UPDATE notes_TABLE ROW STANDOUT
    VIEW.set_editing_note_index(-1);

    // slowing down js_ticker watch
    js_ticker.changeInterval( VIEW.AUTO_SAVE_IDLE_INTERVAL_MS );

    // value setter may trigger notifications
    VINPUT_TA.value       = "";
    input_save( caller );
};
/*}}}*/
//}}}
// STORAGE CONTENT ● save load {{{
/*_ input_save ● content => NEXT-SESSION localStorage {{{*/
let input_save = function(_caller)
{
let caller = "input_save";
if(tag_this) log(MODULE+caller+"%c"+ (_caller ? (" ← "+_caller) : ""), LBB,lb0);

    if( VIEW.is_input_auto_insert_prefix() ) return;

    // STORE CURRENT INPUT CONTENT (WILL BE RESTORED BY NEXT RELOAD)
    let input_storage_key = get_input_storage_key();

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
/*_ input_load ● content <= PREV-SESSION localStorage {{{*/
let input_load = function()
{
let caller = "input_load";
if(tag_this) log(MODULE+caller+"%c last input content?", LBB,lb0);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ GUI MAY NOT BE READY WHEN called on bootstrap ● (event deferred)
    //└────────────────────────────────────────────────────────────────────────┘
    if(!notes_TABLE || !notes_TABLE.firstElementChild)
        return;

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ NO SAVED INPUT CONTENT FROM PREVIOUS SESSION                           │
    //└────────────────────────────────────────────────────────────────────────┘
    let input_storage_key = get_input_storage_key();

    let text = localStorage.getItem( input_storage_key )
        ||      "";

    // DEFAULT TO SCROLL LAST NOTE INTO VIEW
    if(!text) {
        N_PROXY.note_scrollIntoView();

        reset_input("input_load: !text");
        return;
    }

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ some text was saved into localStorage on previous session exit         │
    //│ resuming edit                                                          │
    //└────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RESUME STATE2_EDITING SOME EXISTING NOTE                                      │
    //└────────────────────────────────────────────────────────────────────────┘
    let           nArray = N_PROXY.get_nArray();
    for(let index=nArray.length-1; index >= 0; --index)
    {
        let        note = nArray[index];
        if(text == note.text)
        {
            let note_row = notes_TABLE.firstElementChild.children[index];
          //VIEW.note_5_onclick_edit({ target: note_row }, index);
// TRYING INPUT.FOCUS() TO RESUME NOTE EDIT {{{
//          input.addEventListener("mouseenter", (event) => event.target.focus());
//          input.addEventListener("mouseenter", ()      =>        input.focus());
//}}}
            N_PROXY.note_5_onclick_edit_text_index(note_row.dataset.content, index);
            return;
        }
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RELOAD UNCOMMITED INPUT CONTENT FROM PREVIOUS SESSION                  │
    //└────────────────────────────────────────────────────────────────────────┘
 // input.value = text;
 VINPUT.value = text;

    // SCROLL LAST NOTE INTO VIEW
    N_PROXY.note_scrollIntoView();

if(log_this) log( text );
};
/*}}}*/
let get_input_storage_key = function() { return "input__"+ js_store.get_page_storage_key(); };
let get_id_wh_storage_key = function() { return "id_wh__"+ js_store.get_page_storage_key(); };
//}}}
// STORAGE LAYOUT ● save load {{{
/*_ layout_peek {{{*/
/* COOLDOWN timeout observer {{{*/
const ID_WH_SAVE_COOLDOWN = 2000;

let   id_wh_save_timeout;
let   resizeObserver;
/*}}}*/
let layout_peek = function(element)
{
// ⚠ log {{{
let caller = "layout_peek";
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
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

    let id_wh_storage_key = get_id_wh_storage_key();

    let val = localStorage.getItem( id_wh_storage_key);
    if(!val) return;
    let  id_wh_array = JSON.parse( val ) || [];

    for(let id_wh of id_wh_array)
    {
        let target = document.querySelector("#"+id_wh.id        );
        if( target ) {
            target.style.width  = id_wh.width +"px";
            target.style.height = id_wh.height+"px";
        }
if(log_this) log(`🟤 Element ${id_wh.id} resized to: ${id_wh.width} x ${id_wh.height}`);
    }

    //note_DETAILS.open = true; // let load_details_open_state do this
};
/*}}}*/
//}}}
//⚠ PUBLIC {{{
return { add_notes_GUI

    //┌────────────────────────────────────────────────────────────────────────────┐
    ,    reset_input
    //│ ● called by
    //│   VIEW.note_5_onclick_edit
    //│    N_PROXY.onclick_SAVE
    //│    N_PROXY.note_2_onclick_import
    //│    N_PROXY.note_6_onclick_delete
    //└────────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────────┐
    , input_save
    //│ ● called by
    //│   js_notes.onload ➔ visibilitychange listener
    //│   VIEW.note_5_onclick_edit
    //└────────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────────┐
    , input_load
    //│ ● called by
    //│      N_PROXY.load_saved_notes
    //│      N_PROXY.load_server_notes
    //└────────────────────────────────────────────────────────────────────────────┘

    //┌────────────────────────────────────────────────────────────────────────────┐
    , layout_load
    //│ ● called by
    //│      js_notes.onload
    //└────────────────────────────────────────────────────────────────────────────┘
    , get value()       { return input.value     ; }
    , set value(val)    { VINPUT_TA.value = val; }

    //┌────────────────────────────────────────────────────────────────────────────┐
    //│ PRIVATE:
    //├────────────────────────────────────────────────────────────────────────────┤
    //│ ● layout_peek
    //│ ● layout_eval
    //│ ● layout_save
    //│ ● layout_load
    //└────────────────────────────────────────────────────────────────────────────┘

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
    return {
        //┌──────┬─────────────────────────────────────────────────────────────┐
        //│ SET: │            VINPUT_TA.value = "TEXT";
        //├──────┼─────────────────────────────────────────────────────────────┤
        //│ GET: │ let text = VINPUT_TA.value;
        //└──────┴─────────────────────────────────────────────────────────────┘
        get value()      { return textarea.value; },
        set value(val)   { setValue( val ); },
        //┌────────────────────────────────────────────────────────────────────┐
        //│ SUBSCRIBE: ● returns the un-subscribe function
        //└────────────────────────────────────────────────────────────────────┘
        on: (ta, fn) => { textarea = ta;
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
