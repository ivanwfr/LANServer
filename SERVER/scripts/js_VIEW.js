//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_VIEW.js                                           ● _TAG (261208:16h:00)
//└────────────────────────────────────────────────────────────────────────────┘
/* DOC ● Leo AI {{{
### Leo AI: HOW THEY WORK TOGETHER
//┌────────────────────────────────────────────────────────────────────────────┐
//│ 1. **User Action ➔ Intent (`transition`)**:
//│ When the user clicks `save_note`, the VIEW doesn"t care
//│ *how* saving works or whether it"s an update or creation.
//│ It simply fires `CONTROLER.transition(VIEW_SAVE_NOTE, payload)`.
//│
//│ 2. **State Machine ➔ Side Effect (`DATA`)**:
//│ The state machine intercepts this, updates its internal
//│ state to `STATE SAVING`, and triggers the appropriate `DATA`
//│ module method.
//│
//│ 3. **State Machine ➔ Notification (`subscribe`)**:
//│ Once the async operation completes, the state machine
//│ shifts back to `STATE IDLE` and broadcasts the new state to
//│ all listeners, triggering `VIEW.render()` automatically.
//│
//│ Would you like to see how error handling (such as a network
//│ failure during `DATA.save`) can be seamlessly integrated
//│ into the state machine transitions?
//└────────────────────────────────────────────────────────────────────────────┘
//┌────────────────────────────────────────────────────────────────────────────┐
//│ Here is how `VIEW.js` can be structured using a clean IIFE pattern:
//│ to wire up the event listeners to  `CONTROLER.transition()`
//│ and handle reactive UI updates via `CONTROLER.subscribe ()
//├────────────────────────────────────────────────────────────────────────────┤
//│ ● BUS.emit(UI-event) ● BUS.on(MODEL-update)
//└────────────────────────────────────────────────────────────────────────────┘
}}}*/
// ⚠ IMPORT {{{

// eslint-disable no-unused-vars */
// eslint-disable object-shorthand */

/* exported VIEW        */
/* globals  BUS         */
/* globals  N_PROXY       */
/* globals  VINPUT      */
/* globals  js_log      */
/* globals  js_ticker   */
import {    BUS         } from "./js_BUS.js"
import {    N_PROXY     } from "./js_NOTES.js"
import {    js_log      } from "./js_log.js"
import {    js_ticker   } from "./js_ticker.js"

//}}}
let VIEW = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🔴VIEW\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register( { module_name : "VIEW"
                 , module_num  : 2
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

let LBB = lbB+lf2+"; background-color: #200; border: 3px inset #800;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       CNTRL_STATE_CHANGED
      ,       VIEW_SELECT_NOTE
      ,       VIEW_SAVE_NOTE
      ,       VIEW_DELETE_NOTE
      } = BUS.EVENTS;

//}}}
// ⚠ INTERN BUS STATES {{{
const {       STATE1_IDLE
      ,       STATE2_EDITING
      ,       STATE3_SAVING
      ,       STATE4_DELETING
      } = BUS.STATES;

//}}}
// ⚠ const {{{

const AUTO_SAVE_IDLE_INTERVAL_MS = 5000;
const AUTO_SAVE_EDIT_INTERVAL_MS = 1000;
const AUTO_SAVE_TAG              = "(AUTO_SAVE)\n";

const BUTTON_PURGE_NAME   = "No Deleted Notes";
const BUTTON_PURGE_TITLE  = "▲ Import Deleted Notes";

const BUTTON_EXPORT_NAME  = "Export → 📝";
const BUTTON_EXPORT_TITLE = "Export Notes\nto Clipboard";

const BUTTON_IMPORT_NAME  =            "↓ Import ↑";
const BUTTON_IMPORT_TITLE = "Import Notes\npasted in Input\n▲ above";

const STATUS_LINE_TITLE   = "Click: brighter — bigger — dimmer";

const PLACEHOLDER_CREATE_PROMPT = "Type your note here...";
const PLACEHOLDER_IMPORT_PROMPT = "\n" + "Paste all Notes to import here...";
const PLACEHOLDER_EXPORT_REPORT = "\n" + "{count}Notes\n" + "have been exported\n" + "into the clipboard";
const PLACEHOLDER_IMPORT_REPORT = "\n" + "{count}Notes\n" + "have been imported\n" + "from the clipboard";

//}}}
// ⚠ VARIABLES {{{
let note_DETAILS;
let note_input_TA;
let note_save_BUTTON;
let notes_DIV;
let notes_TABLE;

/*}}}*/
// 🟤 LOAD ● GUI HTML {{{
//● onload ● [emit VIEW_SELECT_NOTE] ● [on: CNTRL_STATE_CHANGED]  {{{
let onload = function(e)
{
// ⚠ log {{{
let caller = "VIEW.onload("+e.type+")";
if(tag_this) log(MODULE+caller, LBB);
if(log_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
if(log_this) {
    log(MODULE+caller, LBB);
    log("%c................e.type %c["+ e.type              +"]", lf6 , lb1);
    log("%c...document.readyState %c["+ document.readyState +"]", lf6 , lb2);
}
//}}}
// ⚠ (already called guard) {{{
if( note_input_TA ) {
    log(MODULE+caller, LBB);
    js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
    log("%c.............note_input_TA %c["+ note_input_TA?.tagName  +"]", lf6 , lb1);
    return;
}
//}}}

    add_notes_GUI();

    VINPUT.layout_load();

    // ADD EVENT HANDLERS
    document         .addEventListener("visibilitychange" , document_on_visibilitychange);
    note_save_BUTTON .addEventListener("click"            , saveButton_on_click         );
    notes_TABLE      .addEventListener("click"            , notes_TABLE_on_click        );
    note_input_TA    .addEventListener("blur"             , input_blur_listener         );
    note_input_TA    .addEventListener("focus"            , input_focus_listener        );
    js_ticker.setInterval(() => save_note_auto({ type: "AUTO_SAVE" }), AUTO_SAVE_IDLE_INTERVAL_MS);

    // Subscribe to the *State Machine* to receive *CONTROLER STATE CHANGES*
    BUS.on(CNTRL_STATE_CHANGED, (payload) => render(payload.cntrlStateKey, payload.data), "VIEW::render");

// ⚠ log {{{
if(log_this) {
    log("%c● note_input_TA...:\t"+ (note_input_TA    && note_input_TA   .tagName), lf6);
    log("%c● note_save_BUTTON:\t"+ (note_save_BUTTON && note_save_BUTTON.tagName), lf6);
    log("%c● notes_TABLE.....:\t"+ (notes_TABLE      && notes_TABLE     .tagName), lf6);
}
//}}}
};
//}}}
//● innerHTML {{{
//    SELECT_SYMBOLS {{{
const SELECT_SYMBOLS   = `
<label for="symbols" onclick ='N_PROXY.note_3_onclick_select(event)'>⚠</label>
<select id="symbols" onchange='N_PROXY.note_3_onclick_select(event)'>

  <option value="⚠ " >⚠ </option>
  <option value="❌" >❌</option>
  <option value="✅" >✅</option>
  <option value="√ " >√ </option>
  <option value="\t">TAB</option>

  <option value="⏳">⏳ </option>
  <option value="🔓">🔓 </option>
  <option value="🚦">🚦 </option>
  <option value="🚧">🚧 </option>
  <option value="🚩">🚩 </option>

  <option value="◯ " >◯ 0</option>
  <option value="🟤" >🟤1</option>
  <option value="🔴" >🔴2</option>
  <option value="🟠" >🟠3</option>
  <option value="🟡" >🟡4</option>
  <option value="🟢" >🟢5</option>
  <option value="🔵" >🔵6</option>
  <option value="🟣" >🟣7</option>
  <option value="⚫" >⚫8</option>
  <option value="⚪️" >⚪️9</option>

  <option value="↑"  >↑  </option>
  <option value="→"  >→  </option>
  <option value="↓"  >↓  </option>
  <option value="←"  >←  </option>

  <option value="▲"  >▲  </option>
  <option value="▶"  >▶  </option>
  <option value="▼"  >▼  </option>
  <option value="◀"  >◀  </option>

</select>
`;
//}}}
//    NOTE_DETAILS_HTML {{{
const NOTE_DETAILS_HTML   = `
<summary >📝 My Notes for This Page</summary>
<div>
    <button   id="narr_button"             onclick='VIEW.narrower                (event);'></button>
    <button   id="tune_button"             onclick='VIEW.tunesize                (event);'></button>
    <button   id="wide_button"             onclick='VIEW.wider                   (event);'></button>
    <br>
    <textarea id="note_input_TA" placeholder="${PLACEHOLDER_CREATE_PROMPT}"></textarea>
    <button   id="note_save_BUTTON"                                                                                        >Save Note</button>
    <button   id="notes_trashed_BUTTON"    onclick='  N_PROXY.note_7_onclick_purge (event);' title='${BUTTON_PURGE_TITLE}' >${BUTTON_PURGE_NAME} </button>
    ${SELECT_SYMBOLS}
    <button       class="cb_BUTTON"        onclick='  N_PROXY.note_3_onclick_export(event);' title='${BUTTON_EXPORT_TITLE}'>${BUTTON_EXPORT_NAME}</button>
    <button       class="cb_BUTTON"        onclick='  N_PROXY.note_2_onclick_import(event);' title='${BUTTON_IMPORT_TITLE}'>${BUTTON_IMPORT_NAME}</button>
    <DIV      id="notes_DIV">
     <TABLE   id="notes_TABLE"></TABLE>
    </DIV>
    <div      id="status_line"             onclick='VIEW.tune_status             (event);' title='${STATUS_LINE_TITLE}'    ></div>
</div>
`;
//}}}
/*_ add_notes_GUI ● NOTE_DETAILS_HTML ● onclick {{{*/
let add_notes_GUI = function()
{
// ⚠ log {{{
let caller = "add_notes_GUI";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ GUI INIT
    //└────────────────────────────────────────────────────────────────────────┘
    note_DETAILS             = document.createElement("DETAILS");
    note_DETAILS.id          = "note_DETAILS";
    note_DETAILS.className   = "empty";
    note_DETAILS.innerHTML   = NOTE_DETAILS_HTML;
    document.body.appendChild( note_DETAILS );

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ GUI DOM REFS
    //└────────────────────────────────────────────────────────────────────────┘
    note_input_TA            = document.querySelector("#note_input_TA"      );
    note_save_BUTTON         = document.querySelector("#note_save_BUTTON"   );
    notes_DIV                = document.querySelector("#notes_DIV"          );
    notes_TABLE              = document.querySelector("#notes_TABLE"        );

    let notes_trashed_BUTTON = document.querySelector("#notes_trashed_BUTTON");

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ⚠ LEAK (VIEW ➔ N_PROXY)
    //└────────────────────────────────────────────────────────────────────────┘
    N_PROXY.add_notes_GUI({   note_DETAILS
                          ,   note_input_TA
                          ,   note_save_BUTTON
                          ,   notes_trashed_BUTTON
                          ,   notes_TABLE
    });

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ⚠ LEAK (VIEW ➔ VINPUT)
    //└────────────────────────────────────────────────────────────────────────┘
    VINPUT.add_notes_GUI( {   note_DETAILS
                          ,   note_input_TA
                          ,   notes_DIV
                          ,   notes_TABLE
   });
};
/*}}}*/
/*_ saveButton_on_click {{{*/
let saveButton_on_click = function(e) /* eslint-disable-line no-unused-vars */
{
// log {{{
let caller = "saveButton_on_click";
if(tag_this) console_clear("VIEW."+caller);
if(tag_this) log(MODULE+caller, LBB);
//}}}
        let content = note_input_TA.value.trim();
        let index   = get_editing_note_index();
      //let content   = note_input_TA.dataset.content;  // as set by VINPUT.reset_input() //FIXME
        BUS.emit(VIEW_SAVE_NOTE, { type: e.type, content, index }, caller);
};
/*}}}*/
/*_ notes_TABLE_on_click {{{*/
let notes_TABLE_on_click = function(e)
{
// log {{{
let caller = "notes_TABLE_on_click";
if(tag_this) console_clear("VIEW."+caller);
if(tag_this) log(MODULE+caller, LBB);
//}}}
    let row = e.target.closest("tr");
    if(!row ) return;

    //┌────────────────────────────────────────────────────────────────┐
    //│ ID      **nArray[index)**
    //└────────────────────────────────────────────────────────────────┘
    let noteId = row.dataset.id;

    //┌────────────────────────────────────────────────────────────────┐
    //│ DELETE  **delete-btn**
    //│ notes_TABLE ● VIEW_DELETE_NOTE
    //└────────────────────────────────────────────────────────────────────┘
    if(e.target.classList.contains("delete_button"))
    {
      //[❌] TODO3
        BUS  .      emit(VIEW_DELETE_NOTE, noteId, caller);
    }
    //┌────────────────────────────────────────────────────────────────┐
    //│ notes_TABLE ● VIEW_SELECT_NOTE
    //└────────────────────────────────────────────────────────────────────┘
    else {
        //┌────────────────────────────────────────────────────────────┐
        //│ CONTENT **nArray[index].text**
        //└────────────────────────────────────────────────────────────┘
        let     content = row.dataset.content;
//              note_input_TA.value = content;
//              note_input_TA.title = 'VIEW\n🔵 notes_TABLE.addEventListener("click")'; /* eslint-disable-line quotes */
      //[✅] TODO4
        BUS  .      emit(VIEW_SELECT_NOTE, { type: e.type, id: noteId, content }, caller);
    }
};
/*}}}*/
/*_ document_on_visibilitychange {{{*/
let document_on_visibilitychange = function(e)
{
// log {{{
let caller = "document_on_visibilitychange";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    if( document.hidden && note_input_TA.value )
    {
        VINPUT.input_save("visibilitychange listener");
        let payload
            = { index  : get_editing_note_index()
              , content: note_input_TA.value
            };
        N_PROXY.onclick_SAVE( { type: e.type, ...payload } );
    }
};
/*}}}*/
//}}}
//}}}
// 🔴 USER GUI LAYOUT BUTTONS {{{
/*● wider ● Increase textarea width {{{*/
let wider = function()
{
let caller = "wider";
if(tag_this) log(MODULE+caller, LBB);

    let rect = note_input_TA.getBoundingClientRect();
    note_input_TA.style.width = parseInt(rect.width * 1.2)+"px";
};
/*}}}*/
/*● narrower ● Decrease textarea width {{{*/
let narrower = function(e) /* eslint-disable-line no-unused-vars */
{
let caller = "narrower";
if(tag_this) log(MODULE+caller, LBB);

    let rect = note_input_TA.getBoundingClientRect();
    note_input_TA.style.width = parseInt(rect.width * 0.8)+"px";
};
/*}}}*/
/*● tunesize ● Cycle layout sizes {{{*/
let tunesize = function(e)
{
let caller = "tunesize";
if(tag_this) log(MODULE+caller, LBB);

    if(!e.target) return;

    let w;
    switch(e.target.className)
    {
    case "layout1": w =  "300px";  update_layout_width(w); e.target.title = e.target.className = "layout2"; break; /* eslint-disable-line no-multi-assign */
    case "layout2": w =  "700px";  update_layout_width(w); e.target.title = e.target.className = "layout3"; break; /* eslint-disable-line no-multi-assign */
    case "layout3": w =  "900px";  update_layout_width(w); e.target.title = e.target.className = "layout4"; break; /* eslint-disable-line no-multi-assign */
    case "layout4": w = "1000px";  update_layout_width(w); e.target.title = e.target.className = "default"; break; /* eslint-disable-line no-multi-assign */
    default       : w =  "500px";  update_layout_width(w); e.target.title = e.target.className = "layout1"; break; /* eslint-disable-line no-multi-assign */
    }
};
/*}}}*/
/*_ update_layout_width ● Helper for tunesize {{{*/
let update_layout_width = function(w)
{
    note_input_TA.style.width = w;
    notes_DIV    .style.width = w;
};
/*}}}*/
//}}}
// 🟠 NOTE STATUS {{{
/*_ tune_status ● Cycle status display modes {{{*/
let tune_status = function(e) /* eslint-disable-line no-unused-vars */
{
let caller = "tune_status";
if(tag_this) log(MODULE+caller, LBB);

    let status_line = get_status_line();
    if(!status_line) return;

    if     ( !status_line.classList.contains("brighter") ) status_line.classList.add   ("brighter");
    else if( !status_line.classList.contains("bigger"  ) ) status_line.classList.add   ("bigger"  );
    else {                                                 status_line.classList.remove("brighter");
                                                           status_line.classList.remove("bigger"  );
    }
};
/*}}}*/
/*_ show_status ● Display status message {{{*/
let show_status = function(msg)
{
let caller = "show_status";
if(tag_this) log(MODULE+caller+" %c"+ msg, LBB, lb0);

    let status_line = get_status_line();
    if(!status_line) return;

    status_line.msg        = msg;
    status_line.innerHTML  = msg +" "+ (status_line.tail_msg || "");

    // ... with a copy to *note_save_BUTTON* title
    note_save_BUTTON.title = msg;
};
/*}}}*/
/*_ tail_status ● Update tail message in status line {{{*/
let tail_msg_1;
let tail_msg_2;

let tail_status = function(...args)
{
    let status_line = get_status_line();
    if(!status_line) return;

    // CACHE
    tail_msg_1 = args[0] ? args[0] : tail_msg_1;
    tail_msg_2 = args[1] ? args[1] : tail_msg_2;

    // TITLE
    status_line.title = "Click: brighter — bigger — dimmer"
        + (tail_msg_1 ? "\n● " + tail_msg_1 : "")
        + (tail_msg_2 ? "\n● " + tail_msg_2 : "")
        +               "\n● x"+ layout_count +" layout count";

    // UPDATE STATUS TAIL MESSAGE
    status_line.tail_msg
    = (tail_msg_1 ? "<em class='tail_msg'>"+tail_msg_1+"</em>" : "")
    + (tail_msg_2 ? "<em class='tail_msg'>"+tail_msg_2+"</em>" : "");

    // REDISPLAY CURRENT MESSAGE
    show_status(status_line.msg || "…");
};
/*}}}*/
/*_ tics_status ● Format layout count as bullet string {{{*/
const BULLETS = [ "◯","🟤","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪️" ];
let tics_status = function( count )
{
let caller = "tics_status";
if(tag_this) log(MODULE+caller+"(count "+ count +")", LBB);

    let   cent = parseInt(       count / 100);
    let   tens = parseInt(       count /  10);
    let   unit =                 count %  10 ;

    let b_cent = (count >= 100) ? BULLETS[  cent %  10] : "";
    let b_tens = (count >=  10) ? BULLETS[  tens %  10] : "";
    let b_unit = (count >=   0) ? BULLETS[  unit %  10] : "";

    return b_cent + b_tens + b_unit;
};
/*}}}*/
//}}}
// 🟡 NOTE RENDER {{{
// ● layout_notes {{{
//┌─────────────────────────────────────────────────────────────────[...]
//│ LAYOUT & RENDER             🔴🔴🔴🔴🔴🔴🔴🔴🔴🔴
//└─────────────────────────────────────────────────────────────────[...]
/*● layout_notes ● Populate or clear notes table {{{*/
//┌────────────────────────────────────────────────────────────────────────────┐
//│ Purpose: Render nArray into notes_TABLE
//│ Called from: MODEL after save/delete, VIEW on state change
//│ @param {string} _caller - Debug label
//│ @param {number} index - Which note to highlight (optional)
//└────────────────────────────────────────────────────────────────────────────┘
// ⚠ layout_count {{{
let layout_count = 0;
//}}}
let layout_notes = function(nArray, standout_index=-1, _caller="?")
{
let caller = "layout_notes";
if(tag_this) log(MODULE+caller+" ← "+ _caller, LBB);
//(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

    //┌──────────────────────────────────────────────────────────────[...]
    //│ ENSURE TABLE IS AVAILABLE
    //└──────────────────────────────────────────────────────────────[...]
    if(!notes_TABLE) {
if(log_this) log("...TABLE NOT FOUND", lb1+lbB);
        return;
    }

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 2. POPULATE OR CLEAR [note_row] ● @see SERVER/style/N_PROXY.css
    //└────────────────────────────────────────────────────────────────────────┘
    layout_notes_TABLE( nArray );

    //┌──────────────────────────────────────────────────────────────[...]
    //│ LAYOUT COUNTER (for status display)
    //└──────────────────────────────────────────────────────────────[...]
    layout_count += 1;

    //┌──────────────────────────────────────────────────────────────[...]
    //│ HIGHLIGHT LAST HANDLED NOTE
    //└──────────────────────────────────────────────────────────────[...]
    standout_note_at_index( standout_index );

    //┌──────────────────────────────────────────────────────────────[...]
    //│ UPDATE SUMMARY (via js_NOTES.js)
    //└──────────────────────────────────────────────────────────────[...]
    N_PROXY.update_summary();

    //┌──────────────────────────────────────────────────────────────[...]
    //│ DEBUG: Log layout operation
    //└──────────────────────────────────────────────────────────────[...]
    if(log_this) {
        log("%c● _caller.......:\t%c["+ _caller        +"]", lf6, lb0);
        log("%c● standout_index:\t%c["+ standout_index +"]", lf6, lb1);
        log("%c● layout_cnt....:\t%c["+ layout_count   +"]", lf6, lb2);
        log("%c● nArray.len....:\t%c["+ nArray.length  +"]", lf6, lb3);
    }
};
/*}}}*/
/*_ layout_notes_TABLE {{{*/
let layout_notes_TABLE = function(nArray)
{
    let innerHTML
        = nArray.length
        ? nArray.map((note, index) => layout_get_TR(note, index)).join("")
        : "<TR><TD class='no_notes_yet_TD' colspan='6'>No notes yet</TD></TR>"
    ;

    notes_TABLE.innerHTML = "<TABLE id='notes_TABLE'>"+ innerHTML +"</TABLE>";
};
/*}}}*/
/*_ layout_get_TR {{{*/
let layout_get_TR = function(note, index)
{
    return ""
        + "<TR         class='"+ layout_get_note_class  (note) +"'"
        +     "      data-id='"+                    index  +"'"
        +     " data-content='"+ layout_get_note_content(note) +"'"
        +  "                                                     >"
        + layout_get_TD_note_num(note, index)
        + layout_get_TD_check   (note, index)
        + layout_get_TD_edit    ()
        + layout_get_TD_text    (note)
        + layout_get_TD_time    (note)
        + layout_get_TD_delete  ()
        + "</TR>"
    ;
};
/*}}}*/
/*_ layout_get_TD_note_num {{{*/
let layout_get_TD_note_num = function(note, index)
{
    return  "<TD>"
        +   " <div class='note_num'>"+ (index+1) +"</div>"
        +   "</TD>"
    ;
};
/*}}}*/
/*_ layout_get_TD_check    {{{*/
let layout_get_TD_check    = function(note, index)
{
    return  "<TD>"
        +   " <button class='check_button'"
        +   "         title='Check note'"
        +   "       onclick='MODEL.check(event,"+index+")'>"
        +   " </button>"
        +   "</TD>"
    ;
};
/*}}}*/
/*_ layout_get_TD_edit     {{{*/
let layout_get_TD_edit     = function()
{
    return  "<TD>"
        +   " <button class='edit_button' title='Edit note'></button>"
        +   "</TD>"
    ;
    // @see ::before pseudo-element ● SERVER/style/notes.css
};
/*}}}*/
/*_ layout_get_TD_text     {{{*/
let layout_get_TD_text     = function(note)
{
    return "<TD>"
        +  " <div class='truncated'>"+ escapeHTML(note.text) +"</div>"
        +  "</TD>"
    ;
};
/*}}}*/
/*_ layout_get_TD_time     {{{*/
let layout_get_TD_time     = function(note)
{
    return "<TD onclick='event.cancelBubble = true;'>"
        +  " <small  class='timestamp'>"+ layout_get_note_time(note) +"</small>"
        +  "</TD>"
    ;
};
/*}}}*/
/*_ layout_get_TD_delete   {{{*/
let layout_get_TD_delete   = function()
{
    return "<TD>"
        +  " <button class='delete_button' title='Delete note'></button>"
        +  "</TD>"
    ;
    // @see ::before pseudo-element ● SERVER/style/notes.css
};
/*}}}*/
/*_ layout_get_note_class {{{*/
let layout_get_note_class = function(note)
{
    return "note_row"
        +  (note.checked                        ? " checked"  :"")+"'"
        +  (note.text.includes( AUTO_SAVE_TAG ) ? " AUTO_SAVE":"")+"'";
};
/*}}}*/
/*_ layout_get_note_content {{{*/
let layout_get_note_content = function(note)
{
    return escapeHTML( note.text ).replace(AUTO_SAVE_TAG, "");
};
/*}}}*/
/*_ layout_get_note_time {{{*/
let layout_get_note_time = function(note)
{
    return new Date( note.timestamp ).toLocaleString();
};
/*}}}*/
//}}}
//● render     ➔ content ● VINPUT  ●utton  ●able {{{
//┌────────────────────────────────────────────────────────────────────────┐
//│ Render *VIEW CHANGE* based on *CONTROLER STATE CHANGE* notification
//└────────────────────────────────────────────────────────────────────────┘
let render = function(cntrl_state, payload)
{
// log {{{
let caller = "render("+cntrl_state+")";
if(tag_this) log(MODULE+caller, LBB);
if(log_this) {
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
    log("%c● called_by..:\t%c" + get_src_link()                        , lf6 , lb0);
    log("%c● cntrl_state:\t%c["+ cntrl_state                       +"]", lf6 , lb1);
    log("%c● payload....:\t%c["+ ellipsis(JSON.stringify(payload)) +"]", lf6 , lb3);
}
//}}}
    switch( cntrl_state ) {
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● STATE1_IDLE       ● INPUT_CLEAR ● SAVE_BUTTON_RESET
    //└────────────────────────────────────────────────────────────────────────┘
    //{{{
    case  STATE1_IDLE      :                    // POINT TO SELECTED NOTE INDEX
    note_save_BUTTON.style.pointerEvents    = "";
    set_el_label(note_save_BUTTON, "Add Note #"+ (N_PROXY.get_NOTES_count()+1));

    if(VINPUT.value) VINPUT.reset_input();
    break;

    //}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● STATE2_EDITING   ● INPUT_LOAD ● SAVE_BUTTON_ADJUST **TODO**
    //└────────────────────────────────────────────────────────────────────────┘
    //{{{
    case  STATE2_EDITING   :                    // POINT TO EDITED NOTE INDEX
    note_save_BUTTON.style.pointerEvents    = "";
    N_PROXY.note_5_onclick_edit_text_index(payload.content, payload.id);
    break;

    //}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● STATE3_SAVING    ● SAVE_BUTTON_ADJUST **TODO**
    //│ ● STATE4_DELETING  ● SAVE_BUTTON_ADJUST **TODO**
    //└────────────────────────────────────────────────────────────────────────┘
    //{{{
    case  STATE3_SAVING    :
    case  STATE4_DELETING  :
    note_save_BUTTON.style.pointerEvents    = "none";
    set_el_label(   note_save_BUTTON
                , ((cntrl_state === STATE3_SAVING)
                   ? "SAVING...⚙" : "DELETING...🗑")
                ,   GLOW_TIME_MS);
    set_el_label(   note_save_BUTTON
                , ((cntrl_state === STATE3_SAVING)
                   ? "SAVED...✔" : "DELETED...✔")
                ,   GLOW_TIME_MS);
    break;
    //}}}
    }
};
//}}}
/*_ set_el_label {{{*/
// const {{{
const GLOW_TIME_MS = 1000;
const LABEL_QUEUE  = "labelQueue"; // ATTRIBUTE=[data-label-queue]

let drain_label_timeout;
//}}}
let set_el_label = function(el,label,duration_arg=0)
{
// ⚠ log {{{
let caller = "set_el_label("+(el.id || el.tagName)+")";
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ DEBOUNCE
    //└────────────────────────────────────────────────────────────────────────┘
    if(label == el.textContent) return;
    let q_array             = JSON.parse(el.dataset[LABEL_QUEUE] || "[]");
    let found; q_array.forEach((q_item) => found ||= (q_item.text == label));
    if( found ) return;

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ PUSH LATEST LABEL    ● AT QUEUE END
    //└────────────────────────────────────────────────────────────────────────┘
if(tag_this) log(MODULE+caller+" %c duration=["+duration_arg+"] %c label=["+label+"]", LBB,LBB+lf3,LBB+lf5);

    q_array.push({ text: label , duration: duration_arg } );

    el.dataset[LABEL_QUEUE] = JSON.stringify( q_array );

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ DRAIN OLDEST LABEL  ● FROM QUEUE HEAD
    //└────────────────────────────────────────────────────────────────────────┘
    if(!drain_label_timeout)
        drain_label_handler(el);
};
/*}}}*/
/*_ drain_label_handler {{{*/
let drain_label_handler = function(el)
{
// ⚠ log {{{
let caller = "drain_label_handler("+(el.id || el.tagName)+")";
if(log_this) log(MODULE+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ One down...
    //└────────────────────────────────────────────────────────────────────────┘
    drain_label_timeout = null;
    el.classList.remove("pending");

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ *q_array.length* to go...
    //└────────────────────────────────────────────────────────────────────────┘
    let q_array = JSON.parse(el.dataset[LABEL_QUEUE] || "[]");
    if(!q_array.length ) return;

    let { text, duration } = q_array.shift();

    el.dataset[LABEL_QUEUE] = JSON.stringify( q_array );

if(tag_this) log(MODULE+caller+": 🟤"+(duration ? "TRANSIENT("+duration+"ms)":"PERMANENT")+(q_array.length ? (" OF "+q_array.length+" LABELS"):" LAST LABEL")+"%c"+text, LBB,LBB);

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SET LABEL TEXT AND STYLE
    //└────────────────────────────────────────────────────────────────────────┘
    el.textContent = text;
    el.classList.toggle("pending", !!duration);

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SCHEDULE NEXT AFTER TRANSIENT GLOW DURATION
    //└────────────────────────────────────────────────────────────────────────┘
    if(duration || q_array.length)
        drain_label_timeout = setTimeout(drain_label_handler, duration, el);

};
/*}}}*/
/* ● standout_note_at_index ● Highlight note row {{{*/
//┌─────────────────────────────────────────────────────────────────[...]
//│ TABLE STATUS & HIGHLIGHTING 🟠🟠🟠🟠🟠🟠🟠🟠🟠🟠
//└─────────────────────────────────────────────────────────────────[...]
let standout_note_index;

let standout_note_at_index = function(index)
{
let caller = "standout_note_at_index";
if(tag_this) log(MODULE+caller+"(index "+index+")", LBB);

    if(index < 0)
        index = standout_note_index;

    // clip at last note
    if( index     >=  N_PROXY.get_NOTES_count())
        index      =  N_PROXY.get_NOTES_count() -1;

    // fallback to last standout_note_index
    let is_last_note
        =  (index >= 0)
        && (index == (N_PROXY.get_NOTES_count() -1));

    if( is_last_note && N_PROXY.is_last_note_AUTO_SAVE() )
        index = standout_note_index;

    document.querySelectorAll(".standout").forEach((el) => el.classList.remove("standout"));

    if(index >= 0)
    {
        standout_note_index = index;
        note_scrollIntoView( index );
    }
};
/*}}}*/
// ● note_scrollIntoView {{{
//┌─────────────────────────────────────────────────────────────────[...]
//│ SCROLLING UTILITIES         🟡🟡🟡🟡🟡🟡🟡🟡🟡🟡
//└─────────────────────────────────────────────────────────────────[...]
/*_ note_scrollIntoView ● Scroll note into viewport {{{*/
let note_scrollIntoView = function(index=-1)
{
let caller = "note_scrollIntoView";
if(tag_this) log(MODULE+caller+"(index "+ index+")", LBB);

    let nArray = N_PROXY.get_nArray();
    if( !nArray.length ) return;

    if(   (index <  0            )
       || (index >= nArray.length)
      )
        index  = nArray.length - 1;

    let tr = notes_TABLE.firstElementChild.children[ index ];
    if( tr )
        tr.classList.add("standout");

    note_row_scrollIntoView(tr);
};
/*}}}*/
/*_ note_row_scrollIntoView {{{*/
let NOTE_ROW_SCROLLINTOVIEW_DELAY = 500;
let note_row_scrollIntoView_timeout;

let note_row_scrollIntoView = function(tr)
{
let caller = "note_row_scrollIntoView";
if(tag_this) log(MODULE+caller+": debounce set", LBB);

    if(note_row_scrollIntoView_timeout) clearTimeout( note_row_scrollIntoView_timeout );
       note_row_scrollIntoView_timeout =  setTimeout( note_row_scrollIntoView_handler , NOTE_ROW_SCROLLINTOVIEW_DELAY, tr);
};
/*}}}*/
/*_ note_row_scrollIntoView_handler {{{*/
let note_row_scrollIntoView_handler = function(tr)
{
let caller = "note_row_scrollIntoView_handler";
if(tag_this) log(MODULE+caller+"%c\t"+ellipsis(tr.textContent.trim(),50), LBB, lf5);

    note_row_scrollIntoView_timeout = null;

    //┌──────────────────────────────────────────────────────────────[...]
    //│ Get the nearest scrollable ancestor (vertical only)
    //└──────────────────────────────────────────────────────────────[...]
    let        box = getClosestScrollableAncestor( tr );
    if(       !box ) return;

    let   row_rect =  tr.getBoundingClientRect();
    let   box_rect = box.getBoundingClientRect();

    //┌──────────────────────────────────────────────────────────────[...]
    //│ Calculate scroll offset to center row in viewport
    //└──────────────────────────────────────────────────────────────[...]
    let offset_old  = parseInt(row_rect.top - box_rect.top     );
    let offset_new  = parseInt(  offset_old - box_rect.height/2);

    // [tr] is already fully visible, no scroll required
    if(   (row_rect.top    > box_rect.top)
       && (row_rect.bottom < box_rect.bottom)
     )
        return;
    let box_scrollY = box.scrollTop + offset_new;

    //┌──────────────────────────────────────────────────────────────[...]
    //│ Use requestAnimationFrame to ensure DOM is ready
    //└──────────────────────────────────────────────────────────────[...]
    requestAnimationFrame(() => {
        box.scrollTo({ top: box_scrollY, behavior: "smooth" });
    });
};
/*}}}*/
/*_ getClosestScrollableAncestor ● Find scrollable parent {{{*/
let getClosestScrollableAncestor = function(el)
{
    if(    !el ) return null;

    return (el == document.documentElement)
            ? null
            : ( el.scrollHeight > el.clientHeight)
              ? el
              : getClosestScrollableAncestor(el.parentElement);
};
/*}}}*/
//}}}
//}}}
// 🟢 NOTE SAVE {{{
// save_note_auto {{{*/
let save_note_auto_result_cache = "";
let save_note_auto = function(e={})
{
//{{{
let caller = "save_note_auto";
//(log_this) log(MODULE+caller+"%c\n\t"+save_note_auto_result_cache.trim(), LBB,lb0);

    let save_note_auto_result = "";
//}}}
try {
    // SAME AS ORIGINAL ● ...return {{{
    let   text = note_input_TA.value.trim();
    if(  !text
       || is_input_auto_insert_prefix()
       || is_input_same_as_original()
      ) {
        save_note_auto_result      += "\t🟤 NO TEXT-CHANGE TO SAVE\n";
//if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

        if(note_save_BUTTON.style.pointerEvents ==  "none")
            note_save_BUTTON.disabled   = false;    // full opacity for animation
        else
            note_save_BUTTON.disabled   =  true;    // dimmed while no animation

        if(N_PROXY.is_last_note_AUTO_SAVE())
        {
            save_note_auto_result  +=  "\t🔴 AUTO-SAVE-NOTE DELETED\n";
            let nArray = N_PROXY.get_nArray();
            N_PROXY.note_6_onclick_delete(e, nArray.length-1);

            js_ticker.changeInterval( AUTO_SAVE_IDLE_INTERVAL_MS );
            note_input_TA.classList.remove("edit");
            save_note_auto_result  +=  "\t🟢 TICKER SET TO IDLE-INTERVAL: "+ AUTO_SAVE_IDLE_INTERVAL_MS+"ms\n";
        }
        return;
    }
    //}}}
    /* NO INPUT TEXT ● ...return {{{*/
    if( !text ) {
        save_note_auto_result   = "\t⚫ NO INPUT TEXT\n";

        return;
    }
    /*}}}*/
    // SOME INPUT MODS              ● *note_save_BUTTON*  enabled {{{
    else {
        save_note_auto_result       = "\t🟣 SAVE NOTE BUTTON ENABLED\n";

        note_save_BUTTON.disabled   = false;
    }
    //}}}
    // SAME AS LAST SAVED {{{
    if( is_input_same_as_last_AUTO_SAVE() )
    {
        save_note_auto_result =  "\t🟢 AUTO-SAVE-NOTE SAME AS INPUT\n";
        return;
    }
    //}}}
    // CHANGED ● ADDING AUTO_SAVE NOTE {{{
    let nArray = N_PROXY.get_nArray();
    let index;
    if( N_PROXY.is_last_note_AUTO_SAVE() )
    {
        index = nArray.length-1;
    }
    else {
        index = nArray.length;
    }
    if( index >= 0) {
        save_note_auto_result =  "\t🟡 AUTO-SAVE-NOTE #"+ index +" UPDATED\n";

        text      = AUTO_SAVE_TAG + text;
        if(index >= nArray.length) nArray.push({ text , timestamp: Date.now() });
        else                       nArray[index].text = text;
        layout_notes(nArray, index, caller);

        js_ticker.changeInterval( AUTO_SAVE_EDIT_INTERVAL_MS );
        note_input_TA.classList.add("edit");
        save_note_auto_result +=  "\t🟠 TICKER SET TO EDIT-INTERVAL: "+ AUTO_SAVE_EDIT_INTERVAL_MS+"ms\n";
    }
    //}}}
} catch(ex) { console.warn(caller+" Exception:\n"+ ex);
} finally   {
// ⚠  {{{
    if( save_note_auto_result_cache != save_note_auto_result)
    {
//(tag_this) log("%c\t"+ save_note_auto_result.trim()               , lb0);
if(tag_this) log(MODULE+caller+"%c\n\t"+save_note_auto_result_cache.trim(), LBB,lb0);

        save_note_auto_result_cache = save_note_auto_result;
    }
//}}}
}
};
/*}}}*/
/*_ set_editing_note_index {{{*/
//{{{
const EDITING_NOTE_NUM     = "editingNoteNum";    // CSS selector: [data-editing-note-num]
const BULLET_ECC_NUM       = "bulletEccNum"  ;    // CSS selector: [data-bullet-ecc-num]
//}}}
let set_editing_note_index = function(index)
{
// ⚠ log {{{
let caller = "set_editing_note_index( "+index+" )";
if(tag_this) log(MODULE+caller, LBB);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    // 1/2 - SET *note_save_BUTTON.dataset* *EDITING_NOTE_NUM* {{{
    index      = parseInt( index );
    if( index >= 0)
    {
      //note_save_BUTTON.textContent    = "Update Note #"+   (index + 1)      ;
        set_el_label(note_save_BUTTON,    "Update Note #"+   (index + 1))     ;
        note_save_BUTTON.dataset        [EDITING_NOTE_NUM] = (index + 1)      ;
        note_save_BUTTON.dataset        [BULLET_ECC_NUM  ] = (index + 1) % 10 ;

        // MARK PREVIOUS EDITED NOTE
        notes_TABLE.querySelectorAll(".editing").forEach((el) => {
            el.classList.remove(      "editing");
            el.classList.add   (      "edited" );
        });

        // SELECTED STATE2_EDITING NOTE
        notes_TABLE.firstElementChild.children[index].classList.add("editing");
    }
    //}}}
    // 2/2 - DEL *note_save_BUTTON.dataset* *EDITING_NOTE_NUM* {{{
    else {
        // STATE2_EDITING NOTE LIST ITEM DONE
        notes_TABLE.querySelectorAll(".editing").forEach((el) => {
            el.classList.remove(      "editing");
            el.classList.add   (      "edited" );
        });

        // NEW LAST NOTE NUMBER
        index = N_PROXY.get_NOTES_count(); // POINT TO NEW NOTE INDEX

        set_el_label(note_save_BUTTON,    "Add Note #"+      (index+1)     );
delete  note_save_BUTTON.dataset        [EDITING_NOTE_NUM];
        note_save_BUTTON.dataset        [BULLET_ECC_NUM  ] = (index+1) % 10 ;
    }
    //}}}
    // STANDOUT LAST EDITED NOTE at *index* {{{
    N_PROXY.standout_note_at_index( index );

    //}}}
};
/*}}}*/
/*_ get_editing_note_index {{{*/
let     editing_note_index_cache;
let get_editing_note_index = function()
{
// ⚠ log {{{
let caller = "get_editing_note_index";
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RETURN *note_save_BUTTON.dataset* *EDITING_NOTE_NUM*
    //└────────────────────────────────────────────────────────────────────────┘
    let index = -1;
    let attr  = note_save_BUTTON.dataset[ EDITING_NOTE_NUM ];
    if( attr ) index = parseInt(attr-1);
// ⚠ log {{{
if(index != editing_note_index_cache)
{
if(tag_this) log(MODULE+caller+"\t...return "+ index, LBB+lf5);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
    editing_note_index_cache = index;
}
//}}}
    return index;
};
/*}}}*/
//}}}
// 🔵 NOTE INPUT {{{
/*_ is_input_same_as_original {{{*/
let unsaved_input_evidence_cache;
let is_input_same_as_original = function()
{
// ⚠ {{{
let caller = "is_input_same_as_original";
    let text  = note_input_TA.value.trim();
    let index = get_editing_note_index();
    let unsaved_input_evidence = "";
//}}}
    // NO: ● no original to compare to {{{
    if( index < 0) {
        unsaved_input_evidence = "NO ORIGINAL TO COMPARE TO";

    }
    //}}}
    // NO: ● note_input_TA text == note text {{{
    if(!unsaved_input_evidence)
    {
        let AUTO_SAVE_text = AUTO_SAVE_TAG + text;

        let nArray = N_PROXY.get_nArray();
        if(   nArray[index].text.trim()
              != AUTO_SAVE_text.substring(AUTO_SAVE_TAG.length).trim()
          )
            unsaved_input_evidence = "TEXT HAS CHANGED";
    }
    //}}}
    // YES ● no change {{{
    let result = (unsaved_input_evidence == "");
    //}}}
// ⚠ log {{{
if(unsaved_input_evidence != unsaved_input_evidence_cache)
{
if(tag_this) log(MODULE+caller+"\tSAVE_NOTE: ...return "+ (result ? "🟢 SAME AS ORIGINAL" : "🔴 "+unsaved_input_evidence), LBB);
//(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

    unsaved_input_evidence_cache = unsaved_input_evidence;
}
//}}}
    return result;
};
/*}}}*/
/*_ is_input_same_as_last_AUTO_SAVE {{{*/
let AUTO_SAVE_change_evidence_cache;
let is_input_same_as_last_AUTO_SAVE = function()
{
//{{{
let caller = "is_input_same_as_last_AUTO_SAVE";

    let text   = note_input_TA.value.trim();
    let nArray = N_PROXY.get_nArray();
    let AUTO_SAVE_change_evidence = "";
//}}}
    // No auto-save note yet {{{
    if(!nArray.length)
    {
        AUTO_SAVE_change_evidence = "NO SAVED NOTES";
    }
    //}}}
    // note_input_TA text == auto-save-note text {{{
    if(!AUTO_SAVE_change_evidence)
    {
        let AUTO_SAVE_text  = AUTO_SAVE_TAG + text;
        if(nArray[nArray.length-1].text.trim() != AUTO_SAVE_text.trim())
        AUTO_SAVE_change_evidence = "INPUT HAS CHANGED";
    }
    //}}}
//{{{
    let result
        = (AUTO_SAVE_change_evidence == "");

    if(AUTO_SAVE_change_evidence != AUTO_SAVE_change_evidence_cache)
    {
if(tag_this) log(MODULE+caller+ (result ? " ✅ AUTO_SAVE STORED" : " ❌ "+AUTO_SAVE_change_evidence), LBB);

        AUTO_SAVE_change_evidence_cache = AUTO_SAVE_change_evidence;
    }
    return result;
//}}}
};
/*}}}*/
/*● is_input_auto_insert_prefix {{{*/
let is_input_auto_insert_prefix = function()
{
//{{{
//let caller = "is_input_auto_insert_prefix";
//if(log_this) log(MODULE+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● CHECK  AUTO-INSERT NEW NOTE NUM
    //└────────────────────────────────────────────────────────────────────────┘
    if(!note_input_TA      ) return false;
    if(!note_input_TA.value) return false;

    // contains the auto-number (trimming aside)

    let     new_note_num  = get_input_auto_insert_prefix();
    return (new_note_num.trim() == note_input_TA.value.trim());

};
//}}}
/*● input_focus_listener {{{*/
let input_focus_listener = function()
{
//{{{
let caller = "input_focus_listener";
if(log_this) log(MODULE+caller+"\t🟢 input_focus_listener", LBB);
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● INSERT AUTO-INSERT NEW NOTE NUM
    //└────────────────────────────────────────────────────────────────────────┘
    if(!note_input_TA.value ) {
      //note_input_TA.value = get_input_auto_insert_prefix();
        VINPUT.value        = get_input_auto_insert_prefix();
        note_input_TA.select();
        note_input_TA.classList.add("auto_insert_prefix");
    }
};
/*}}}*/
/*● input_blur_listener {{{*/
let input_blur_listener = function()
{
//{{{
let caller = "input_blur_listener";
if(log_this) log(MODULE+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● AUTO-INSERT NEW NOTE NUM
    //└────────────────────────────────────────────────────────────────────────┘
    if( is_input_auto_insert_prefix() )
    {
     // note_input_TA.value = "";
     VINPUT.value = "";
        save_note_auto();
    }
};
/*}}}*/
/*_ get_input_auto_insert_prefix {{{*/
let get_input_auto_insert_prefix = function()
{
    let nArray = N_PROXY.get_nArray();
    let    num = nArray.length + 1;

    if( N_PROXY.is_last_note_AUTO_SAVE() )
       num -= 1;

    return             num+".\t";
};
/*}}}*/
//}}}
// ⚠ UTILITY //{{{
/*● escapeHTML ● Sanitize text for HTML {{{*/
let escapeHTML = function(text)
{
    if (!text) return "";
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
        .replace(/\0x60/g, "&#096;")
    ;
};
/*}}}*/
/*● copy_to_clipboard ● Copy text to system clipboard {{{*/
let copy_to_clipboard = function(buffer)
{
let caller = "copy_to_clipboard";
if(tag_this) log(MODULE+caller, LBB);
if(log_this) log( buffer );

    navigator.clipboard.writeText( buffer );
};
/*}}}*/
/*_ get_status_line ● Safe accessor for status line {{{*/
let get_status_line = function()
{
    return document.querySelector("#status_line");
};
/*}}}*/
//}}}
// ⚠ PULIC {{{
return { name: "VIEW"
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    onload             // MVC MIGRATION
    //│  CNTRL.onload
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    layout_notes       // MVC VIEW RENDERING
    //│  N_PROXY.onclick_SAVE
    //│  N_PROXY.note_2_onclick_import
    //│  N_PROXY.note_4_onclick_check
    //│  N_PROXY.note_6_onclick_delete
    //│  N_PROXY.load_saved_notes
    //│  N_PROXY.load_server_notes
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    narrower           // exposed for onclick
    ,    tunesize           // exposed for onclick
    ,    wider              // exposed for onclick
    ,    tune_status        // exposed for onclick
    //│  BUTTON onclick
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    tail_status        // not used FIXME (args?...)
    ,    tics_status        // not used FIXME (count BULLETS)
    ,    show_status
    //│  N_PROXY.request_server_upload
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    set_editing_note_index
    //│  TODO
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    get_editing_note_index
    //│  TODO
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    is_input_auto_insert_prefix
    //│  js_VINPUT.input_listener
    //│  js_VINPUT.input_check_empty_state
    //│  js_VINPUT.input_save
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    AUTO_SAVE_EDIT_INTERVAL_MS
    //│  js_VINPUT.input_listener
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    AUTO_SAVE_IDLE_INTERVAL_MS
    //│  js_VINPUT.reset_input
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    AUTO_SAVE_TAG
    //│  N_PROXY.is_last_note_AUTO_SAVE
    //│  N_PROXY.layout_get_note_class
    //│  N_PROXY.layout_get_note_content
    //│  N_PROXY.note_4_onclick_check
    //│  N_PROXY.note_6_onclick_delete
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    copy_to_clipboard
    //│  N_PROXY.note_3_onclick_export
    //└────────────────────────────────────────────────────────────────────────┘

    , PLACEHOLDER_CREATE_PROMPT
    , PLACEHOLDER_IMPORT_PROMPT
    , PLACEHOLDER_EXPORT_REPORT
    , PLACEHOLDER_IMPORT_REPORT

};
//}}}
})();
// ⚠ EXPORT {{{
export { VIEW }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . VIEW = VIEW;
//}}}
