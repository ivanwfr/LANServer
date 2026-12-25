//┌────────────────────────────────────────────────────────────────────────────┐
//│ js_VIEW.js                                           ● _TAG (261225:18h:35)
//└────────────────────────────────────────────────────────────────────────────┘
/* DOC ● Leo AI {{{
### Leo AI: HOW THEY WORK TOGETHER
//┌────────────────────────────────────────────────────────────────────────────┐
//│ 1. **User Action ➔ Intent (`transition`)**:
//│ When the user clicks `save_note`, the VIEW doesn"t care
//│ *how* saving works or whether it"s an update or creation.
//│ It simply fires `CONTROLER.transition(CNTRL_SAVE_NOTE, payload)`.
//│
//│ 2. **State Machine ➔ Side Effect (`DATA`)**:
//│ The state machine intercepts this, updates its internal
//│ state to `STATE SAVING`, and triggers the appropriate `DATA`
//│ module method.
//│
//│ 3. **State Machine ➔ Notification (`subscribe`)**:
//│ Once the async operation completes, the state machine
//│ shifts back to `STATE IDLE` and broadcasts the new state to
//│ all listeners, triggering `VIEW.render_state()` automatically.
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

/* exported VIEW        */ //  VIEW
/* globals  BUS         */ //  CNTRL HELPER
/* globals  N_ARRAY     */ //✘   via MODEL
/* globals  VINPUT      */ //  VIEW  HELPER
/* globals  js_log      */ //  MVC   HELPER
/* globals  js_ticker   */ //  VIEW  HELPER
import {    BUS         } from "./js_BUS.js"
import {    N_ARRAY     } from "./js_NOTES.js"
import {    js_log      } from "./js_log.js"
import {    js_ticker   } from "./js_ticker.js"

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ N_ARRAY
    //├────────────────────────────────────────────────────────────────────────┤
    //│ ✅ TRASHED_NOTE_HEADER
    //│ ✅delete_LAST_AUTO_SAVE
    //│ ✅delete_nArray_at_index
    //│ ✅delete_nArray_trashed_at_index
    //│ ✅get_checked
    //│ ✅get_notes_count   ➔ get_note_rows_count
    //│ ✅is_last_note_index
    //│
    //│ ● get_nArray
    //│ ● get_nArray_buffer
    //│ ● get_nArray_trashed_buffer
    //│ ● get_nArray_trashed_length
    //│ ● set_checked
    //│
    //└────────────────────────────────────────────────────────────────────────┘

//}}}
let VIEW = (function() {
// 🟤 INTERN {{{
// ⚠ INTERN log {{{
const MODULE = "%c🔴VIEW\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */

js_log.register({ module_name: "VIEW"
                , module_num : 2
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

let LBB = lbB+lf2+"; background-color: #200; border: 3px inset #800;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       CNTRL_STATE_CHANGED
      ,       CNTRL_DELETE_NOTE
      ,       CNTRL_LAYOUT_NOTES             /* eslint-disable-line no-unused-vars */
      ,       CNTRL_SAVE_NOTE
      ,       CNTRL_SELECT_NOTE
      ,       CNTRL_UPDATE_TRASH
      ,       N_ARRAY_ADD
      ,       N_ARRAY_EMPTY_TRASH
      ,       N_ARRAY_EXPORT_BUFFER
      ,       N_ARRAY_IMPORT_BUFFER
      ,       N_ARRAY_UPDATE
      ,       N_FETCH_NOTES_LOADED
      ,       N_FETCH_REQUEST_UPLOAD
      ,       N_FETCH_STATUS
      ,       VIEW_CHECK_INPUT_EMPTY_STATE
      ,       VIEW_DELETE_NOTE_AT_INDEX
      ,       VIEW_EXPORT_REPORT
      ,       VIEW_INIT_INPUT_PLACEHOLDER
      ,       VIEW_ONCLICK_CHECK
      ,       VIEW_ONCLICK_SAVE
      ,       VIEW_RESUME_EDITING_INDEX
      ,       VIEW_START_EDITING
      ,       VIEW_STOP_EDITING
      ,       VINPUT_SYNC_N_ARRAY_INDEX
      } = BUS.EVENTS;
//}}}
// ⚠ INTERN BUS STATES {{{
const {       STATE1_IDLE
      ,       STATE2_EDITING
      ,       STATE3_SAVING
      ,       STATE4_DELETING
      } = BUS.STATES;

//}}}
// ⚠ INTERN BUS STRINGS {{{
const {       BUTTON_EXPORT_NAME
      ,       BUTTON_EXPORT_TITLE
      ,       BUTTON_IMPORT_NAME
      ,       BUTTON_IMPORT_TITLE
      ,       BUTTON_PURGE_NAME
      ,       BUTTON_PURGE_TITLE
      ,       PLACEHOLDER_CREATE_PROMPT
//    ,       PLACEHOLDER_EXPORT_REPORT
      ,       PLACEHOLDER_IMPORT_PROMPT
      ,       PLACEHOLDER_IMPORT_REPORT
      ,       STATUS_LINE_TITLE
      } = BUS.STRINGS;

//}}}
//}}}
// 🔴 GUI {{{
// ⚠ DOM {{{

const TICKER_IDLE_INTERVAL_MS   = 5000;
const TICKER_EDIT_INTERVAL_MS   = 1000;

const NO_NOTES_YET_TD_CLASS     = "no_notes_yet_TD";

let note_DETAILS;
let note_input_TA;
let note_save_BUTTON;
let notes_DIV;
let notes_TABLE;
let notes_trashed_BUTTON;

/*}}}*/
// 🟤 LOAD ● GUI ● HANDLERS {{{
//● onload ● [emit CNTRL_SELECT_NOTE] ● [on: CNTRL_STATE_CHANGED]  {{{
let onload = function(e)
{
// ⚠ log {{{
let caller = "VIEW.onload("+e.type+")";
if(tag_this || BUS.tag_this) log(MODULE+caller, LBB);
if(log_this) {
    log(MODULE+caller, LBB);
    log("%c................e.type %c["+ e.type              +"]", lf6 , lb1);
    log("%c...document.readyState %c["+ document.readyState +"]", lf6 , lb2);
}
//}}}
// ⚠ (already called guard) {{{
if( note_input_TA ) {
    log(MODULE+caller, LBB);
    log("%c.............note_input_TA %c["+ note_input_TA?.tagName  +"]", lf6 , lb1);
    return;
}
//}}}
    // GUI {{{
    add_notes_GUI();

    VINPUT.layout_load();
    //}}}
    // EVENTS {{{
    document         .addEventListener("visibilitychange" , document_on_visibilitychange);
    note_save_BUTTON .addEventListener("click"            , saveButton_on_click         );
    notes_TABLE      .addEventListener("click"            , notes_TABLE_on_click        );
    note_input_TA    .addEventListener("blur"             , input_blur_listener         );
    note_input_TA    .addEventListener("focus"            , input_focus_listener        );
    //}}}
    // START INPUT POLLING TICKER {{{
    js_ticker.setInterval(poll_input_text, TICKER_IDLE_INTERVAL_MS);

    //}}}
    // SUBSCRIBE TO BUS.EVENTS {{{

  //BUS.on(CNTRL_STATE_CHANGED          , render_state                                                                  );
  //BUS.on(CNTRL_STATE_CHANGED          , render_state                         , ["cntrl_state", "content", "index"    ]);
    BUS.on(CNTRL_STATE_CHANGED          , render_state                         , ["cntrl_state"                        ]);

  //BUS.on(N_FETCH_NOTES_LOADED         , (payload) => layout_notes ( payload )                                         );
    BUS.on(N_FETCH_NOTES_LOADED         ,              layout_notes            , ["nArray", "standout_index", "_caller"]);

  //BUS.on(N_FETCH_STATUS               , (payload) => render_status( payload )                                         );
    BUS.on(N_FETCH_STATUS               ,              render_status           , ["status", "notes_uploaded"]           );

  //BUS.on(VIEW_CHECK_INPUT_EMPTY_STATE , input_check_empty_state                                                       );
    BUS.on(VIEW_CHECK_INPUT_EMPTY_STATE , input_check_empty_state              , ["input_value"                        ]);

    BUS.on(VIEW_RESUME_EDITING_INDEX    , edit_input_index                     , ["index"                              ]);
    BUS.on(CNTRL_UPDATE_TRASH           , update_notes_trashed_BUTTON          , ["reason"                             ]);

    BUS.on(VIEW_START_EDITING           , poll_start_editing                   , ["reason", "text"                     ]);
    BUS.on(VIEW_STOP_EDITING            , poll_stop_editing                    , ["reason", "text"                     ]);

    BUS.on(VIEW_DELETE_NOTE_AT_INDEX    , delete_nRow_at_index                 , ["index"                              ]);
    BUS.on(VIEW_ONCLICK_CHECK           , note_4_onclick_check                 , ["event","index"                      ]);
    BUS.on(VIEW_ONCLICK_SAVE            , onclick_SAVE                         , ["type", "index", "content"           ]);

    BUS.on(VIEW_EXPORT_REPORT           , show_message                         , ["message"                            ]);
    BUS.on(VIEW_INIT_INPUT_PLACEHOLDER  , init_input_placeholder);

    //}}}
// ⚠ log {{{
if(log_this) {
    log("%c● note_input_TA...:\t"+ (note_input_TA    && note_input_TA   .tagName), lf6);
    log("%c● note_save_BUTTON:\t"+ (note_save_BUTTON && note_save_BUTTON.tagName), lf6);
    log("%c● notes_TABLE.....:\t"+ (notes_TABLE      && notes_TABLE     .tagName), lf6);
}
//}}}
};
//}}}
//    SELECT_SYMBOLS {{{
const SELECT_SYMBOLS   = `
<label for="symbols" onclick ='VIEW.note_3_onclick_select(event)'>⚠</label>
<select id="symbols" onchange='VIEW.note_3_onclick_select(event)'>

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
    <button   id="narr_button"             onclick='VIEW.narrower             (event);'></button>
    <button   id="tune_button"             onclick='VIEW.tunesize             (event);'></button>
    <button   id="wide_button"             onclick='VIEW.wider                (event);'></button>
    <br>
    <textarea id="note_input_TA" placeholder="${PLACEHOLDER_CREATE_PROMPT}"            ></textarea>
    <button   id="note_save_BUTTON"                                                                                   >Save Note</button>
    <button   id="notes_trashed_BUTTON"    onclick='VIEW.note_7_onclick_purge (event);' title='${BUTTON_PURGE_TITLE}' >${BUTTON_PURGE_NAME} </button>
    ${SELECT_SYMBOLS}
    <button       class="cb_BUTTON"        onclick='VIEW.note_3_onclick_export(event);' title='${BUTTON_EXPORT_TITLE}'>${BUTTON_EXPORT_NAME}</button>
    <button       class="cb_BUTTON"        onclick='VIEW.note_2_onclick_import(event);' title='${BUTTON_IMPORT_TITLE}'>${BUTTON_IMPORT_NAME}</button>
    <DIV      id="notes_DIV">
     <TABLE   id="notes_TABLE"></TABLE>
    </DIV>
    <div      id="status_line"             onclick='VIEW.tune_status          (event);' title='${STATUS_LINE_TITLE}'  ></div>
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
    note_input_TA            = document.querySelector("#note_input_TA"       );
    note_save_BUTTON         = document.querySelector("#note_save_BUTTON"    );
    notes_DIV                = document.querySelector("#notes_DIV"           );
    notes_TABLE              = document.querySelector("#notes_TABLE"         );
    notes_trashed_BUTTON     = document.querySelector("#notes_trashed_BUTTON");
    update_notes_trashed_BUTTON({ reason: caller });

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ⚠ LEAK (VIEW ➔ VINPUT)
    //└────────────────────────────────────────────────────────────────────────┘
    VINPUT.add_notes_GUI( {   note_DETAILS
                          ,   note_input_TA
                          ,   notes_DIV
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

    BUS.emit(CNTRL_SAVE_NOTE, { actionName: CNTRL_SAVE_NOTE, type: e.type, content, index }, caller);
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
    //│ ⚠ ONLY layout_notes matches dataset.id with row index
    //└────────────────────────────────────────────────────────────────┘
  //let noteId = row.dataset.id;
    let rows   = notes_TABLE.firstElementChild.children;
    let noteId = Array.from( rows ).indexOf( row );

    //┌────────────────────────────────────────────────────────────────┐
    //│ DELETE  **delete-btn**
    //│ notes_TABLE ● CNTRL_DELETE_NOTE
    //└────────────────────────────────────────────────────────────────────┘
    if(e.target.classList.contains("delete_button"))
    {
      //[❌] TODO3
      //BUS  .      emit(CNTRL_DELETE_NOTE, { index: noteId }, caller);
        BUS  .      emit(CNTRL_DELETE_NOTE, { actionName: CNTRL_DELETE_NOTE, index: noteId }, caller);
    }
    //┌────────────────────────────────────────────────────────────────┐
    //│ notes_TABLE ● CNTRL_SELECT_NOTE
    //└────────────────────────────────────────────────────────────────────┘
    else {
        //┌────────────────────────────────────────────────────────────┐
        //│ CONTENT **nArray[index].text**
        //└────────────────────────────────────────────────────────────┘
        let     content = row.dataset.content;
//              note_input_TA.value = content;
//              note_input_TA.title = 'VIEW\n🔵 notes_TABLE.addEventListener("click")'; /* eslint-disable-line quotes */
      //[✅] TODO4

      //BUS.emit(CNTRL_SELECT_NOTE, { type: e.type, id: noteId, content }, caller);
        BUS.emit(CNTRL_SELECT_NOTE, { actionName: CNTRL_SELECT_NOTE, type: e.type, index: noteId, content }, caller);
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
    if(document.hidden)
    {
        if(    note_input_TA.value.trim()
           && !is_input_auto_insert_prefix()
          ) {
            VINPUT.input_save_localStorage("visibilitychange listener");
            let payload
                = { index  : get_editing_note_index()
                    , content: note_input_TA.value.trim()
                };
            onclick_SAVE( { type: e.type, ...payload } );
        }
    }
};
/*}}}*/
//}}}
// 🔴 DIALOG BUTTONS {{{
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
let layout_notes = function( payload )
{
    let { nArray
        , standout_index
        , _caller
    } = payload;
// ⚠ log {{{
let caller = "layout_notes";
if(tag_this) log(MODULE+caller+" ← "+ _caller, LBB);
//}}}

    //┌──────────────────────────────────────────────────────────────[...]
    //│ ENSURE TABLE IS AVAILABLE
    //└──────────────────────────────────────────────────────────────[...]
    if(!notes_TABLE) {
if(log_this) log("...TABLE NOT FOUND", lb1+lbB);
        return;
    }

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 2. POPULATE OR CLEAR [note_row] ● @see ../style/notes.css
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

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ POINT TO NEXT NEW NOTE NUMBER
    //└────────────────────────────────────────────────────────────────────────┘
    let input_buffer = note_input_TA.value.trim();
    if(!input_buffer)
        clr_editing_note_index(-1, _caller);

    //┌──────────────────────────────────────────────────────────────[...]
    //│ UPDATE SUMMARY
    //└──────────────────────────────────────────────────────────────[...]
    layout_notes_update_summary( payload );

    //┌──────────────────────────────────────────────────────────────[...]
    //│ DEBUG: Log layout operation
    //└──────────────────────────────────────────────────────────────[...]
    if(log_this) {
        log("%c● _caller.......:\t%c["+ _caller        +"]", lf6, lb0);
        log("%c● standout_index:\t%c["+ standout_index +"]", lf6, lb1);
        log("%c● layout_cnt....:\t%c["+ layout_count   +"]", lf6, lb2);
        log("%c● nArray.length.:\t%c["+ nArray.length  +"]", lf6, lb3);
    }
};
/*}}}*/
/*_ layout_notes_update_summary {{{*/
//{{{
let summary_cache = {};
//}}}
let layout_notes_update_summary = function(payload)
{
    let nArray            = payload.nArray;
    let page_fileName     = payload.page_fileName     || summary_cache.page_fileName;
    let notes_loaded_from = payload.notes_loaded_from || summary_cache.notes_loaded_from;

    let summary = note_DETAILS.firstElementChild;

    /**/summary.childNodes[0].textContent = ""
        +        page_fileName
        +" ("+   nArray.length   +" note"+((nArray.length > 1) ? "s":"")+")"
        +" " +   notes_loaded_from
    ;

    summary_cache = { page_fileName , notes_loaded_from };
};
/*}}}*/
/*_ layout_notes_TABLE {{{*/
let layout_notes_TABLE = function(nArray)
{

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 🚧 FIXME:
    //│ Optimize using a dirty flag ?
    //│ ...a table row can:
    //│ - be deleted
    //│ - be moved
    //│ - change content
    //└────────────────────────────────────────────────────────────────────────┘

    let innerHTML
        = nArray.length
        ? nArray.map((note, index) => layout_get_TR(note, index)).join("")
        : "<TR><TD class='"+NO_NOTES_YET_TD_CLASS+"' colspan='6'>No notes yet</TD></TR>"
    ;

    notes_TABLE.innerHTML = "<TABLE id='notes_TABLE'>"+ innerHTML +"</TABLE>";
};
/*}}}*/
/*_ layout_get_TR {{{*/
let layout_get_TR = function(note, index)
{
    return ""
        + "<TR         class='"+ layout_get_note_class  (note ) +"'"
        +     " data-content='"+ layout_get_note_content(note ) +"'"
        +  "                                                      >"
        + layout_get_TD_note_index(note, index)
        + layout_get_TD_check   (note, index)
        + layout_get_TD_edit    ()
        + layout_get_TD_text    (note)
        + layout_get_TD_time    (note)
        + layout_get_TD_delete  ()
        + "</TR>"
    ;
};
/*}}}*/
/*_ layout_get_TD_note_index {{{*/
let layout_get_TD_note_index = function(note, index)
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
      //+   "       onclick='VIEW.note_4_onclick_check( event, "+index+"  )'>"
        +   "       onclick='VIEW.note_4_onclick_check({event, "+index+" })'>"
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
    // @see ::before pseudo-element ● ../style/notes.css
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
    // @see ::before pseudo-element ● ../style/notes.css
};
/*}}}*/
/*_ layout_get_note_class {{{*/
let layout_get_note_class = function(note)
{
    return "note_row"
        +  (note.checked                            ? " checked"  :"")+"'"
    ;
};
/*}}}*/
/*_ layout_get_note_content {{{*/
let layout_get_note_content = function(note)
{
    return escapeHTML( note.text );
};
/*}}}*/
/*_ layout_get_note_time {{{*/
let layout_get_note_time = function(note)
{
    return new Date( note.timestamp ).toLocaleString();
};
/*}}}*/
//}}}
//}}}
// 🟠 NOTE      ● render ● status ● buttons ● edit ● input {{{
// 🟡 NOTE RENDER {{{
//● render_state     ➔ note_save_BUTTON ● VINPUT  ● NOTES TABLE {{{
let render_state = function(payload)
{
// ⚠ log {{{
let caller = "render_state";
//( !BUS.assert_handler_payload_keys(caller, payload, ["cntrl_state"]) ) return;
    let cntrl_state = payload.cntrl_state;
//}}}
// ⚠ log {{{
if(tag_this) log(MODULE+caller+"%c"+cntrl_state, LBB, lf3);
if(log_this) {
    log("%c● called_by..:\t%c" + get_src_link()                        , lf6 , lb0);
    log("%c● payload....:\t%c["+ ellipsis(JSON.stringify(payload)) +"]", lf6 , lb3);
}
//}}}
    switch( cntrl_state ) {

    case  STATE1_IDLE      :
    note_5_onclick_edit_text_index("", -1, cntrl_state);
    note_save_BUTTON.style.pointerEvents = "";
    break;

    case  STATE2_EDITING   :
//  if( !BUS.assert_handler_payload_keys(caller, payload, ["content", "index"]) ) return;
    note_save_BUTTON.style.pointerEvents = "";
    note_5_onclick_edit_text_index(payload.content, payload.index, cntrl_state);
    break;

    case  STATE3_SAVING    :
    case  STATE4_DELETING  :
    set_el_label(note_save_BUTTON, ((cntrl_state === STATE3_SAVING) ? "SAVING...⚙" : "DELETING...🗑"), GLOW_TIME_MS);
    set_el_label(note_save_BUTTON, ((cntrl_state === STATE3_SAVING) ? "SAVED...✔"  : "DELETED...✔"  ), GLOW_TIME_MS);
    note_save_BUTTON.style.pointerEvents = "none";
    break;

    }
};
//}}}
//┌────────────────────────────────────────────────────────────────────────────┐
//│ NOTE TABLE ROW
//└────────────────────────────────────────────────────────────────────────────┘
// ● standout_note_at_index ● Highlight note row {{{
// ⚠ log {{{
let standout_note_index;
//}}}
let standout_note_at_index = function(index=-1)
{
    // NO CHANGE {{{
    let no_change
        = (index >= 0)
        ?  (standout_note_index == index    )
        :  (standout_note_index == undefined);
    if( no_change ) return;
    //}}}
// ⚠ log {{{
let caller = "standout_note_at_index";
if(tag_this) log(MODULE+caller+"(index "+index+")", LBB);
//}}}
    // PICK LAST SELECTED NOTE {{{
    /**/index      = parseInt(     index );
    if( index      < 0)
        index      = standout_note_index;
    //}}}
    // CLIP AT LAST NOTE ROW {{{
    let notes_rows = notes_TABLE.querySelectorAll("TR");
    if(!notes_rows ) return;

    if(   (index <  0            )
       || (index >= notes_rows.length)
      )
        index    = notes_rows.length - 1;
    //}}}
    // SCROLL NOTE INTO THE NOTES TABLE VIEWPORT {{{
    if(index >= 0) {
        standout_note_index = index;
        note_scrollIntoView( index );
    }
    //}}}
};
//}}}
//_ note_scrollIntoView ● Scroll note into viewport {{{
let note_scrollIntoView = function(index=-1)
{
// ⚠ log {{{
let caller = "note_scrollIntoView";
if(tag_this) log(MODULE+caller+"(index "+ index+")", LBB);
//}}}
    // CLEAR CURRENT STANDOUT NOTE ROW ● @see ../style/notes.css {{{
    document.querySelectorAll(".standout").forEach((el) => el.classList.remove("standout"));

    index     = parseInt( index );
    if( index < 0)
        return;

    //}}}
    // CLIP AT LAST NOTE ROW {{{
    let notes_rows = notes_TABLE.querySelectorAll("TR");
    if(!notes_rows ) return;

    if(   (index <  0            )
       || (index >= notes_rows.length)
      )
        index    = notes_rows.length - 1;
    //}}}
    // HIGHLIGHT SELECTED NOTE ROW {{{
        notes_rows[ index ].classList.add("standout");
        scroll_TR_intoView( notes_rows[ index ] );
    //}}}
};
//}}}
//_ scroll_TR_intoView {{{
//{{{
const SCROLL_TR_INTOVIEW_DELAY = 500;

let scroll_TR_intoView_timeout;
//}}}
let scroll_TR_intoView = function(tr)
{
// ⚠ log {{{
let caller = "scroll_TR_intoView";
if(tag_this) log(MODULE+caller+": debounce set", LBB);
//}}}
    if(scroll_TR_intoView_timeout) clearTimeout( scroll_TR_intoView_timeout );
       scroll_TR_intoView_timeout =  setTimeout( scroll_TR_intoView_handler , SCROLL_TR_INTOVIEW_DELAY, tr);
};
//}}}
//_ scroll_TR_intoView_handler {{{
let scroll_TR_intoView_handler = function(tr)
{
// ⚠ log {{{
let caller = "scroll_TR_intoView_handler";
if(tag_this) log(MODULE+caller+"%c\t"+ellipsis(tr.textContent.trim(),50), LBB, lb0+lf4);

    scroll_TR_intoView_timeout = null;
//}}}
    // DO NOT SCROLL WHEN NOTES DIALOG IS CLOSED {{{
    if(!note_DETAILS || !note_DETAILS.open)
        return;

    //}}}
    // GET THE NEAREST SCROLLABLE ANCESTOR (vertical only, predictable dom) {{{
    let        box = getClosestScrollableAncestor( tr );
    if(       !box ) return;

    let   row_rect =  tr.getBoundingClientRect();
    let   box_rect = box.getBoundingClientRect();
    //}}}
    // SCROLL [PARENT TOP] NEAR [ROW TOP] {{{
    let offset_old  = parseInt(row_rect.top - box_rect.top     );
    let offset_new  = parseInt(  offset_old - box_rect.height/2);
    //}}}
    // [TR] IS ALREADY FULLY VISIBLE, NO SCROLL REQUIRED {{{
    if(   (row_rect.top    > box_rect.top)
       && (row_rect.bottom < box_rect.bottom)
    )
        return;
    let box_scrollY = box.scrollTop + offset_new;
    //}}}
// ⚠ log {{{
//log(".offset_old=["+ offset_old  +"]");
//log(".offset_new=["+ offset_new  +"]");
//log("box_scrollY=["+ box_scrollY +"]");
//}}}
    // SCROLL-TO {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ use requestAnimationFrame to make sure the DOM has updated             │
    //│ when this is triggered by a dynamic event                              │
    //└────────────────────────────────────────────────────────────────────────┘
    requestAnimationFrame(() => {
        box.scrollTo({ top: box_scrollY, behavior: "smooth" });
    });
    //}}}
};
//}}}
//_ getClosestScrollableAncestor ● find scrollable parent {{{
let getClosestScrollableAncestor = function(el)
{
    if(    !el ) return null;

    return (el == document.documentElement)
            ? null
            : ( el.scrollHeight > el.clientHeight)
              ? el
              : getClosestScrollableAncestor(el.parentElement);
};
//}}}

//}}}
// 🟠 NOTE STATUS {{{
/*_ render_status {{{*/
let render_status = function(payload)
{
// log {{{
let caller = "render_status("+payload.status+")";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ADJUST SAVE_BUTTON STYLE (green or red border)
    //│ ● @see ../style/notes.css
    //└────────────────────────────────────────────────────────────────────────┘
    note_save_BUTTON.classList.toggle("notes_uploaded", payload.notes_uploaded);

    show_status( payload.status );
};
/*}}}*/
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
// 🟢 NOTE BUTTONS {{{
/*● onclick_SAVE {{{*/
let onclick_SAVE = function(payload)
{
// ⚠ log {{{
    let caller = "onclick_SAVE";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ FIXME ● responsibility BUS.assert_handler_payload_keys in BUS.emit
    //└────────────────────────────────────────────────────────────────────────┘
    // CHECH FOR A BAD CALL SIGNATURE {{{
    if(   (typeof payload         != "object"    )
       || (typeof payload.content == "undefined")
      ) {
        let err = "%c✘ Unexpected payload arg:\t"+ JSON.stringify(payload)+"\n"
            +     "%c✔ ...it should look like:\t{ index?: # , content: \"text\" }";
        console.warn(MODULE+caller+":\n"+err, lb0+lf2,lb0+lf8,lb0+lf5);
//      throw new Error(caller+": "+err);
        return;
    }
    //}}}
    // payload ● content ● text ● index? {{{
    let index =   (payload.index != undefined)
        ? parseInt(payload.index) : -1;

    let text  =    payload.content;

    //}}}
    // 1/2 UPDATE ● f(payload.index) {{{
    if(index >= 0) {
        BUS.emit(       N_ARRAY_UPDATE        , { index , text });
        BUS.emit(       N_FETCH_REQUEST_UPLOAD, { reason: "Note #"+(index+1)+" EDITED" });
    }
    //}}}
    // 2/2 ADD {{{
    else {
        BUS.emit(       N_ARRAY_ADD           , { text });
        index = get_note_rows_count() - 1;
        BUS.emit(       N_FETCH_REQUEST_UPLOAD, { reason: "Note #"+(index+1)+ " ADDED" });
    }
    //}}}
//    // VIEW UPDATE NOTES TABLE {{{
//    payload    = { nArray, index, caller };
//    BUS.emit(           CNTRL_LAYOUT_NOTES    , payload);
//    //}}}
};
//}}}
/*● note_2_onclick_import ● onclick ● cb_BUTTON {{{*/
let note_2_onclick_import = function(e)
{
// ⚠ log {{{
let caller = "note_2_onclick_import";
if(tag_this) log(MODULE+caller+" "+e.target.textContent, LBB);
//}}}
    // EMPTY INPUT ➔ return
    let input_buffer = note_input_TA.value.trim();
    if(!input_buffer)
    {
        let placeholder = VIEW.PLACEHOLDER_IMPORT_PROMPT;
        center_input_placeholder(  placeholder
                                 , PLACEHOLDER_PROMPT_SHOW_TIME_MS);
        return;
    }

    // clear note_input_TA
    VINPUT.reset_input("note_2_onclick_import");

    BUS.emit(N_ARRAY_IMPORT_BUFFER, { buffer: input_buffer });
};
//}}}
/*● note_3_onclick_export ● onclick ● cb_BUTTON {{{*/
let note_3_onclick_export = function(e)
{
// ⚠ log {{{
let caller = "note_3_onclick_export";
if(tag_this) log(MODULE+caller+" "+e.target.textContent, LBB);
//}}}
    if(!get_note_rows_count()) return;
    BUS.emit(N_ARRAY_EXPORT_BUFFER);
};
let show_message = function(payload)
{
// ⚠ log {{{
    let { message } = payload;
let caller = "show_message("+JSON.stringify(payload)+")";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    center_input_placeholder(message , PLACEHOLDER_REPORT_SHOW_TIME_MS);
};
/*}}}*/
/*● note_3_onclick_select {{{*/
let note_3_onclick_select = function(e)
{
// ⚠ log {{{
let caller = "note_3_onclick_select";
//}}}
    // SELECT "change" ● pick selected option symbol {{{
    let text;
    if(e.target.tagName == "SELECT") {
        text   = e.target.value;
        e.target.labels[0].textContent  = e.target.options[e.target.selectedIndex].textContent;
        e.target.labels[0].dataset.text = text;
    }
    //}}}
    // LABEL "click"   ● pick current label symbol {{{
    else {
        // USE SHOWN LABEL
        text   = e.target.dataset.text || e.target.textContent;

        // PREVENT SELECTION POPUP
        e.preventDefault();
    }
// ⚠ log {{{
if(tag_this) log(MODULE+caller+"("+text+")", LBB);
//}}}
    //}}}
    // Replace any selected text with the new string {{{
    let start = note_input_TA.selectionStart;
    let end   = note_input_TA.selectionEnd;
    note_input_TA.setRangeText(text, start, end, "end");
    //}}}
    // Set caret position {{{
    let caret_position   = start + text.length;
    note_input_TA.selectionStart = caret_position;
    note_input_TA.selectionEnd   = caret_position;
    note_input_TA.focus();
    //}}}
};
//}}}
//● note_4_onclick_check {{{
//t note_4_onclick_check = function(e,index)
let note_4_onclick_check = function(payload)
{
    let { e , index } = payload;
// ⚠ log {{{
let caller = "note_4_onclick_check";
if(tag_this) log(MODULE+caller+" "+ e.type, LBB);
//}}}
    // cancelBubble ● cancel container's click delegation {{{
    e.cancelBubble = true;

    //}}}
    // *e.shiftKey* TRANSCIENT DECORATION {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SHIFT KEY ● TOGGLE COSMETIC NOTE GUI CSS TRANSCIENT DECORATION         │
    //│ ● i.e. volatile page session state (just a user style graffiti)        │
    //│ — no check/uncheck involved, COSMETIC-GUI-VISIBLE ● SESSION-ONLY       │
    //└────────────────────────────────────────────────────────────────────────┘
    if(e.shiftKey)
    {
        e.target.classList.toggle("onShift");
        return;
    }
    e.target.classList.remove("onShift");
    //}}}
    // TOGGLE NOTE CHECKED STATE {{{
    index       =     parseInt( index );
    let checked = !get_checked( index );
  //TODO
  //BUS.emit(N_ARRAY_SET_CHECKED, { index, checked });
    N_ARRAY.set_checked(index, checked);
    //}}}
    // SYNC NOTE CHECK STATE STYLE {{{
    e.target.classList.toggle("checked", checked);

    e.target.closest("TR")
        .className =           "note_row "
        + (          checked ? " checked"  :"") // NOTES TR STYLE *CHECK*
    ;
    //}}}
    // ADJUST INPUT STYLE ● while editing checked note {{{
    if(get_editing_note_index() == index)
        note_input_TA.classList.toggle("checked", checked);
    //}}}
    // REQUEST **SERVER-SIDE** NOTE CHECK STATE *UPDATE* {{{
    BUS.emit(N_FETCH_REQUEST_UPLOAD, { reason: "Note #"+(index+1)+" CHECKED" });

    //}}}
};
//}}}
//● note_5_onclick_edit_text_index {{{
let note_5_onclick_edit_text_index = function(text,index,cntrl_state)
{
// ⚠ log {{{
let caller = "note_5_onclick_edit_text_index";
if(tag_this) log(MODULE+caller+"%c"+ ellipsis(text,32) +"%c index "+ index, LBB, lb0+lf1, lb0+lf2);
//}}}
    // TOGGLE OFF CURRENT EDIT ● RETURN {{{
    let    editing_note_index  = get_editing_note_index();
    if(   (editing_note_index >= 0    )
       && (editing_note_index == index)
      ) {
        // CLEAR INPUT
        VINPUT.reset_input(caller);
        sync_editing_note_index(-1, "CANCEL CURRENT EDIT");

        // DISMISS CURRENT EDIT
        return;
    }
    //}}}

    //┌───────────────────────────────────────────────────────────────────────────┐
    //│ VINPUT SETTER WILL USE [EDITING_NOTE_INDEX] AS AN AUTO_SAVE_NOTE TEMPLATE
    //│ TICKER MAY USE THIS: FIXME in is_input_same_as_original
    //└───────────────────────────────────────────────────────────────────────────┘
    if(text && (index >= 0))
    {
        VINPUT.value = text;
        set_editing_note_index(index, cntrl_state);
    }
    //┌───────────────────────────────────────────────────────────────────────────┐
    //│ DEFAULT TO CURRENTLY EDITED INDEX
    //└───────────────────────────────────────────────────────────────────────────┘
    else {
        if( index < 0)
            index = editing_note_index;
        if( index >= 0)
        {
            edit_input_index( { index } );
        }
        else {
          //TODO
          //BUS.emit(N_ARRAY_SYNC_VINPUT_CONTENT, { text: VINPUT.value });
            BUS.emit(VINPUT_SYNC_N_ARRAY_INDEX, { nArray: N_ARRAY.get_nArray() });
        }
    }
};
//}}}
//● edit_input_index {{{
let edit_input_index = function(payload)
{
    let { index } = payload;
// ⚠ log {{{
let caller = "edit_input_index";
if(tag_this) log(MODULE+caller+"%c index "+ index, LBB, lb0+lf2);
//}}}
    // SYNC EDITING NOTE AT `payload.index` {{{
    sync_editing_note_index(index, "RESUME_EDITING_INDEX");

    //}}}
    // SYNC INPUT `placeholder` {{{
    init_input_placeholder();

    //}}}
    // CLEAR INPUT EDIT `auto_insert_prefix` STYLE {{{
    note_input_TA.classList.remove("auto_insert_prefix");

    //}}}
    // SET INPUT `checked` STYLE {{{
    if( get_checked(index)) note_input_TA.classList.add   ("checked");
    else                    note_input_TA.classList.remove("checked");

    //}}}
};
//}}}
//● note_6_onclick_delete ✓✓✓
//● delete_nRow_at_index  {{{
let delete_nRow_at_index = function(payload)
{
    let { index } = payload;
// ⚠ log {{{
let caller = "delete_nRow_at_index";
if(tag_this) log(MODULE+caller+"%c index ["+index+"]", LBB, lbB);
//}}}
    // CLEAR VIEW INPUT WHEN DELETING EDITED NOTE {{{
    index                   = parseInt(        index );
    if( isNaN(index) ) {
log(caller+": Invalid index=["+index+"]");
        return;
    }
    let editing_note_index  = get_editing_note_index();
    if( editing_note_index == index);
        VINPUT.reset_input( caller );

    //}}}
    // DELETE VIEW NOTES TABLE ROW {{{
    let deleted_row = notes_TABLE.querySelectorAll("TR")[index];
    deleted_row.parentElement.removeChild( deleted_row );

    //}}}
    // RESYNC TABLE LEFT COLUMN ".note_num" ● @see layout_get_TD_note_index {{{
    let note_num = 0;
    notes_TABLE.querySelectorAll(".note_num").forEach((div) => div.textContent = ++note_num); // one-based
    //}}}
    // DELETE NOTE AND ADD IT TO TRASHED NOTES ARRAY {{{
    update_notes_trashed_BUTTON({ reason: caller });

    //}}}
    // ADJUST EDITED NOTE INDEX WHILE EDITING {{{
    if(         editing_note_index >= 0) {
        if     (editing_note_index == index) sync_editing_note_index(                   -1, "EDITED INDEX DELETED");
        else if(editing_note_index >  index) sync_editing_note_index(editing_note_index -1, "EDITED INDEX MOVEDUP");
        else                                 sync_editing_note_index(editing_note_index   , "EDITED INDEX RESUMED");
    }
    //}}}
};
//}}}
/*● note_7_onclick_purge ● onclick ● cb_BUTTON {{{*/
let note_7_onclick_purge = function(e)
{
// ⚠ log {{{
let caller = "note_7_onclick_purge";
if(tag_this) log(MODULE+caller+" "+e.target.textContent, LBB);
//}}}
    // No trashed notes ● return {{{
    if(!N_ARRAY.get_nArray_trashed_length()) return;
    //}}}
    // SYNC INPUT `placeholder` {{{
    init_input_placeholder();

    //}}}
    // 1/2 PURGE DELETED NOTE ARRAY DURING   PURGE_DELETED_NOTES_PROMPT COOLDOWN {{{
    if( notes_trashed_BUTTON.textContent == PURGE_DELETED_NOTES_PROMPT)
    {
        VINPUT.value = "";
      //N_ARRAY.delete_nArray_trashed_at_index(-1);
        BUS.emit( N_ARRAY_EMPTY_TRASH );
      //update_notes_trashed_BUTTON({ reason: caller });
      //// SELF-POST UPDATE
      //BUS.emit(CNTRL_UPDATE_TRASH, { reason: caller });
    }
    //}}}
    // 2/2 DISPLAY DELETED NOTE AS A BUFFER TO IMPORT {{{
    else {
      //TODO
      //BUS.emit(N_ARRAY_PASTE_TRASHED_BUFFER, { input_id: note_input_TA.id });
        VINPUT.value = N_ARRAY.get_nArray_trashed_buffer() +"\n";

        prompt_purge_deleted_notes_BUTTON();
    }
    //}}}
};
//}}}
//}}}
// 🔵 NOTE EDIT {{{
//  poll_input_text {{{*/
// ⚠ log {{{
let poll_result_cache = "";
//}}}
let poll_input_text = function()
{
    //┌───────────────────────────────────────────────────────────────────────────┐
    //│ LOOK FOR INPUT CHANGE WORTH SAVING
    //└───────────────────────────────────────────────────────────────────────────┘
// ⚠ log {{{
let caller = "poll_input_text";
//(log_this) log(MODULE+caller+"%c\n\t"+poll_result_cache.trim(), LBB,lb0);

    let poll_result = "";
//}}}
try {
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 1/2 NO TEXT CHANGE   ● ...return
    //└────────────────────────────────────────────────────────────────────────┘
    let          text = note_input_TA.value.trim();
    let no_input_text =                         !text ? "\t❌    NO INPUT TEXT" : "";
    let auto_num_text = is_input_auto_insert_prefix() ? "\t🟤  AUTO NUM PREFIX" : "";
    let original_text = is_input_same_as_original  () ? "\t⚫ SAME AS ORIGINAL" : "";
    let no_change     = no_input_text
        ||              auto_num_text
        ||              original_text;
    if( no_change )
    {
        poll_result = no_change;

        if( poll_stop_editing({ reason: poll_result , text }) )
            poll_result += " 🟢 TICKER FROM EDIT TO IDLE-INTERVAL: "+ TICKER_IDLE_INTERVAL_MS+"ms";

        return;
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ 2/3 SOME TEXT CHANGE ● ...enable `note_save_BUTTON`
    //└────────────────────────────────────────────────────────────────────────┘
    else {
        note_save_BUTTON.disabled = false;

        poll_result      = " 🟣 SAVE NOTE BUTTON ENABLED";
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ... SOME TEXT CHANGE ● ...enter EDITING input mode
    //└────────────────────────────────────────────────────────────────────────┘
    if( poll_start_editing({ reason: poll_result , text }) )
        poll_result     += " 🟠 TICKER SET TO EDIT-INTERVAL: "+ TICKER_EDIT_INTERVAL_MS+"ms";

} catch(ex) { console.warn(caller+" Exception:\n"+ ex);
} finally   {
// ⚠ log {{{
    if( poll_result != poll_result_cache)
    {
if(tag_this) log(MODULE+caller+"%c"+ poll_result.trim(), LBB, LBB+lf8);
        poll_result_cache          = poll_result;
    }
//}}}
}
};
/*}}}*/
/*_ poll_start_editing {{{*/
let poll_start_editing = function(payload)
{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ START EDITING   ● SET TICKER TO EDIT-INTERVAL
    //└────────────────────────────────────────────────────────────────────────┘
    let { reason , text } = payload;
    if( note_input_TA.classList.contains("edit") ) return false;
// ⚠ log {{{
let caller = "poll_start_editing";
if(tag_this) log(MODULE+caller+"%c"+reason.trim()+"%c"+ellipsis(text,32)
                 ,LBB+lf5      ,LBB+lf3           ,lb0+lf4              );
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    note_input_TA.classList.add         ("edit");

    js_ticker.changeInterval( TICKER_EDIT_INTERVAL_MS );

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SYNC *VINPUT CONTENT* == *EXISTING NOTE TEXT*
    //└────────────────────────────────────────────────────────────────────────┘
  //TODO
  //BUS.emit(N_ARRAY_SYNC_VINPUT_CONTENT, { text: VINPUT.value });
    BUS.emit(VINPUT_SYNC_N_ARRAY_INDEX, { nArray: N_ARRAY.get_nArray() });

    return true;
};
/*}}}*/
/*_ poll_stop_editing {{{*/
let poll_stop_editing = function(payload)
{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ STOP EDITING    ● SET TICKER TO IDLE-INTERVAL
    //└────────────────────────────────────────────────────────────────────────┘
    let { reason , text } = payload;
    if(!note_input_TA.classList.contains("edit") ) return false;
// ⚠ log {{{
let caller = "poll_stop_editing";
if(tag_this) log(MODULE+caller+"%c"+reason.trim()+"%c"+ellipsis(text,32)
                 ,LBB+lf8      ,LBB+lf3           ,lb0+lf4              );
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    if( note_input_TA.classList.contains("edit") )
    {
        note_input_TA.classList.remove  ("edit");

        js_ticker.changeInterval( TICKER_IDLE_INTERVAL_MS );
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ NO TEXT         ➔ NOT UPDATING ANYTHING ➔ SWITCH TO ADDING A NEW NOTE
    //└────────────────────────────────────────────────────────────────────────┘
    if(!text)
        sync_editing_note_index(-1, "INPUT CLEARED");

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SAVE BUTTON STYLE
    //│                 ● DIMMED while  no animation
    //│                 ● FULL OPACITY for animation
    //└────────────────────────────────────────────────────────────────────────┘
    note_save_BUTTON.disabled
        = (note_save_BUTTON.style.pointerEvents !=  "none");

    return true;
};
/*}}}*/
//{{{
const ADD_NOTE_LABEL = "Add Note #";
//}}}
/*_ sync_editing_note_index {{{*/
//┌────────────────────────────────────────────────────────────────────────────┐
//│ ✅ **Single source of truth** for `editingNoteIndex`
//│ ➔ `note_save_BUTTON` is where the **GUI MESSAGE IS DISPLAYED**
//└────────────────────────────────────────────────────────────────────────────┘
//{{{
const EDITING_NOTE_INDEX   = "editingNoteIndex"; // CSS selector: [data-editing-note-index]
const BULLET_ECC_NUM       = "bulletEccNum"    ; // CSS selector: [data-bullet-ecc-num    ]
//}}}
let sync_editing_note_index = function(index, reason)
{
// ⚠ log {{{
let caller = "sync_editing_note_index";
    index = parseInt( index );
//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ VIEW STATE UPDATE REQUIRED  ● (index has changed)
    //└────────────────────────────────────────────────────────────────────────┘
    if(   (index >= 0                )
       && (index <= get_note_rows_count())
//     && (note_save_BUTTON.dataset[EDITING_NOTE_INDEX] != index) // set_el_label must be called
      ) {
        set_editing_note_index(index, reason);
        return;
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ VIEW STATE CLEANUP REQUIRED ● (current index canceled)
    //└────────────────────────────────────────────────────────────────────────┘
    if(   (index <  0)
       && (    note_save_BUTTON.dataset[EDITING_NOTE_INDEX]
           || !note_save_BUTTON.textContent.startsWith( ADD_NOTE_LABEL )
          )
      ) {
        clr_editing_note_index(index, reason);
        return;
    }
    else {
if(tag_this) log(MODULE+caller+"( "+index+" )\t%c"+reason, LBB, lbB+lf8);
    }
};
/*}}}*/
/*_ set_editing_note_index ● 1/2 - (index >= 0) ● SET *note_save_BUTTON.dataset* *EDITING_NOTE_INDEX* {{{*/
let set_editing_note_index = function(index, reason)
{
// ⚠ log {{{
let caller = "set_editing_note_index";
if(tag_this) log(MODULE+caller+"( "+index+" )\t%c"+reason, LBB, lbB+lf4);
//}}}

      //note_save_BUTTON.textContent    = "Update Note #"+ (index + 1)      ;
        set_el_label(note_save_BUTTON,    "Update Note #"+ (index + 1))     ;
        note_save_BUTTON.dataset[BULLET_ECC_NUM    ]     = (index + 1) % 10 ; // one-based
        note_save_BUTTON.dataset[EDITING_NOTE_INDEX]     =  index           ;
        note_save_BUTTON.title  =     (tag_this ? "index=["+index+"]"  : "");

        // MARK PREVIOUS EDITED NOTE
        notes_TABLE.querySelectorAll(".editing").forEach((el) => {
            el.classList.remove(      "editing");
            el.classList.add   (      "edited" );
        });

        // SELECTED STATE2_EDITING NOTE
        let row = notes_TABLE.firstElementChild.children[index] ;
        if(!row ) debugger;
            row.classList.add("editing");

        standout_note_at_index( index );
};
/*}}}*/
/*_ clr_editing_note_index ● 2/2 - (index < 0 ) ● DEL *note_save_BUTTON.dataset* *EDITING_NOTE_INDEX* {{{*/
let clr_editing_note_index = function(index, reason)
{
// ⚠ log {{{
let caller = "clr_editing_note_index";
if(tag_this) log(MODULE+caller+"( "+index+" )\t%c"+reason, LBB, lbB+lf9);
//}}}

        // STATE2_EDITING ➔ RECENTLY EDITED NOTES
        notes_TABLE.querySelectorAll(".editing").forEach((el) => {
            el.classList.remove(      "editing");
            el.classList.add   (      "edited" );
        });

        // NEW LAST NOTE NUMBER
        let note_num = get_note_rows_count()+1;

        set_el_label(note_save_BUTTON,    ADD_NOTE_LABEL+(note_num)     );
        note_save_BUTTON.dataset[BULLET_ECC_NUM    ]   = (note_num) % 10 ;

delete  note_save_BUTTON.dataset[EDITING_NOTE_INDEX];
        note_save_BUTTON.title  =          (tag_this ? "index=[undefined]" : "");

        standout_note_at_index( index );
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
    //│ RETURN *note_save_BUTTON.dataset* *EDITING_NOTE_INDEX*
    //└────────────────────────────────────────────────────────────────────────┘
    let index = -1;
    let attr  = note_save_BUTTON.dataset[ EDITING_NOTE_INDEX ];
    if( attr  ) index = parseInt( attr );
// ⚠ log {{{
if(index != editing_note_index_cache)
{
if(tag_this) log(MODULE+caller+"\t...return "+ index, LBB+lf5);
    editing_note_index_cache = index;
}
//}}}
    return index;
};
/*}}}*/
//}}}
// 🟣 NOTE INPUT {{{
/*_ input_check_empty_state {{{*/
let input_check_empty_state = function(payload)
{
    let input_is_empty = !payload.input_value || is_input_auto_insert_prefix();
// ⚠ log {{{
let caller = "input_check_empty_state";
if(tag_this) log(MODULE+caller+(input_is_empty ? "⚫ INPUT IS EMPTY":"🟢 INPUT IS NOT EMPTY"), LBB+lfX[input_is_empty ? 8:5]);
//}}}

    note_DETAILS.classList.toggle("empty", input_is_empty);
};
/*}}}*/
/*_ is_input_same_as_original {{{*/
//{{{
let unsaved_input_evidence_cache;
//}}}
let is_input_same_as_original = function()
{
// ⚠ {{{
let caller = "is_input_same_as_original";
//}}}
    let index = get_editing_note_index();

    // TICKER MAY USE THIS: FIXME
    if(index < 0)
    {
        let attr  = note_input_TA.dataset[ EDITING_NOTE_INDEX ];
        if( attr  ) index = parseInt( attr );
if(tag_this) log(MODULE+caller+"\t USING note_input_TA.dataset[EDITING_NOTE_INDEX]: index="+ index, LBB);
    }

    // NO: ● no original to compare to {{{
    let unsaved_input_evidence = "";
    if(   (index < 0)
       || (index >= get_note_rows_count())
      ) {
        unsaved_input_evidence = "NO ORIGINAL TO COMPARE TO";
    }
    //}}}
    // NO: ● note_input_TA.value == note.value {{{
    let text  = note_input_TA.value.trim();
    if(!unsaved_input_evidence)
    {
      //let nArray = N_ARRAY.get_nArray();
      //if( nArray[index].text.trim() != text.trim())

        let content = get_notes_row_content( index );
        if( content.trim() != text.trim())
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

    unsaved_input_evidence_cache = unsaved_input_evidence;
}
//}}}
    return result;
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

        sync_editing_note_index(-1, "INPUT FOCUS");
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
        VINPUT.value = "";
        poll_input_text();
    }
};
/*}}}*/
/*_ get_input_auto_insert_prefix {{{*/
let get_input_auto_insert_prefix = function()
{
  //let nArray = N_ARRAY.get_nArray();
  //let    num = nArray.length         + 1;
    let    num = get_note_rows_count() + 1;

    return num+".\t";
};
/*}}}*/
//}}}
// 🟡 NOTE UTIL
/*_ get_note_rows_count {{{*/
let get_note_rows_count = function()
{
    let    tr_array = notes_TABLE.querySelectorAll("TR");
    let    tr_count = tr_array.length;
    if(   (tr_count == 1)
       && (tr_array[0].firstElementChild.classList.contains( NO_NOTES_YET_TD_CLASS ))
      )
        tr_count = 0;
    return tr_count;
};
/*}}}*/
/*_ get_notes_row_content {{{*/
let get_notes_row_content = function(index)
{
    index    = parseInt( index );
    if(index < 0)
        return "";

    let notes_rows
        = notes_TABLE.querySelectorAll("TR");

    if( notes_rows.length > index)
        return notes_rows[  index].dataset.content;
    else
        return "";
};
//}}}
/*_ get_checked {{{*/
let get_checked = function(index)
{
    index = parseInt(index);
    if(              index < 0   ) return false;

    let notes_rows = notes_TABLE.querySelectorAll("TR");
    if(index >= notes_rows.length) return false;
    else                           return notes_rows[index].classList.contains("checked");
};
//}}}
/*_ is_last_note_index {{{*/
let is_last_note_index = function(index)
{
    let notes_count
        = get_note_rows_count();

    return (      index >=  0       )
        && (notes_count >   0       )
        && (notes_count == (index+1))
    ;
};
//}}}
//}}}
// 🟢 PRIVATE   ● button ● prompt {{{
// const {{{
const PLACEHOLDER_PROMPT_SHOW_TIME_MS  =  5000;
const PLACEHOLDER_REPORT_SHOW_TIME_MS  =  5000;
const PLACEHOLDER_REPORT_QUICK_TIME_MS =  2000;
//}}}
/*_ prompt_purge_deleted_notes_BUTTON {{{*/
//{{{
const PURGE_DELETED_NOTES_PROMPT = "PURGE DELETED NOTES";

//}}}
let prompt_purge_deleted_notes_BUTTON = function()
{
    // SHOW HOW TO CLEAR DELETED NOTES
    notes_trashed_BUTTON.classList.add("purge_deleted_notes");    // ../style/notes.css
    notes_trashed_BUTTON.textContent = PURGE_DELETED_NOTES_PROMPT;

    setTimeout(() => {
        notes_trashed_BUTTON.classList.remove("purge_deleted_notes");
        notes_trashed_BUTTON.textContent
            = N_ARRAY.get_nArray_trashed_length()
            + " deleted note"+ ((N_ARRAY.get_nArray_trashed_length() > 1) ? "s":"");
    }, 2000);
};
//}}}
/*_ update_notes_trashed_BUTTON {{{*/
let update_notes_trashed_BUTTON = function(payload)
{
    let nArray_trashed_length = N_ARRAY.get_nArray_trashed_length();
// ⚠ log {{{
let caller = "update_notes_trashed_BUTTON("+JSON.stringify(payload)+")";
if(tag_this) log(MODULE+caller+"%c nArray_trashed_length = "+nArray_trashed_length, LBB, lbB+lf3);
//}}}

    // [disabled]
    if(nArray_trashed_length < 1) notes_trashed_BUTTON.disabled =  true;
    else                          notes_trashed_BUTTON.disabled = false;

    // NUMBER OF DELETED NOTES
    notes_trashed_BUTTON.textContent
        =  nArray_trashed_length
        ? (nArray_trashed_length +" deleted note"+ ((nArray_trashed_length > 1) ? "s":""))
        :                         "No deleted Notes";

    // ALL DELETED NOTES TEXT IN BUTTON TITLE TOOLTIP
    notes_trashed_BUTTON.title
        = N_ARRAY.get_nArray_trashed_buffer()
        . replace(/\n\n+/g,"\n");
};
//}}}
/*_ center_input_placeholder {{{*/
let center_input_placeholder = function(placeholder,delay)
{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SHORTEN MESSAGE DURATION WHEN INPUT IS NOT EMPTY
    //└────────────────────────────────────────────────────────────────────────┘
    let input_content = VINPUT.value;
    if( input_content )
    {
        delay               = PLACEHOLDER_REPORT_QUICK_TIME_MS;
        note_input_TA.value = "";
    }
    note_input_TA.setAttribute( "placeholder", placeholder);
    note_input_TA.classList.add("center_input_placeholder");
    setTimeout(init_input_placeholder, delay, { input_content });
};
//}}}
/*_ init_input_placeholder {{{*/
let init_input_placeholder = function(payload={})
{
// ⚠ log {{{
    let { input_content } = payload;
let caller = "init_input_placeholder("+input_content+")";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    note_input_TA.setAttribute(    "placeholder", VIEW.PLACEHOLDER_CREATE_PROMPT);

    note_input_TA.classList.remove("center_input_placeholder");

    // RESTORE EDITED NOTE
    if( input_content )
        note_input_TA.value = input_content;
};
//}}}
//}}}
// 🔵 UTILITY   ● escape ● clipboard ● label {{{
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
/*_ get_status_line ● Safe accessor for status line {{{*/
let get_status_line = function()
{
    return document.querySelector("#status_line");
};
/*}}}*/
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
        set_el_label_drain_handler(el);
};
/*}}}*/
/*_ set_el_label_drain_handler {{{*/
let set_el_label_drain_handler = function(el)
{
// ⚠ log {{{
let caller = "set_el_label_drain_handler("+(el.id || el.tagName)+")";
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
        drain_label_timeout = setTimeout(set_el_label_drain_handler, duration, el);

};
/*}}}*/
//}}}
// ⚠  PUBLIC {{{
return { name: "VIEW"
, onclick_SAVE

, note_2_onclick_import
, note_3_onclick_export
, note_3_onclick_select
, note_4_onclick_check
, note_5_onclick_edit_text_index
//delete_nRow_at_index
, note_7_onclick_purge

, init_input_placeholder

    // VINPUT direct call ● consider calling CONTROLER and use BUS messaging
  //, poll_start_editing
  //, poll_stop_editing

    ,    get_editing_note_index
    ,    is_input_auto_insert_prefix
    ,    narrower           // exposed for onclick
    ,    note_scrollIntoView
    ,    onload             // MVC MIGRATION
    ,    sync_editing_note_index
    ,    tail_status        // NOT USED FIXME (args?...)
    ,    tics_status        // NOT USED FIXME (count BULLETS)
    ,    tune_status        // exposed for onclick
    ,    tunesize           // exposed for onclick
    ,    wider              // exposed for onclick

    ,    PLACEHOLDER_CREATE_PROMPT
    ,    PLACEHOLDER_IMPORT_PROMPT
    ,    PLACEHOLDER_IMPORT_REPORT
    ,    TICKER_EDIT_INTERVAL_MS
    ,    TICKER_IDLE_INTERVAL_MS

    // BUS.on handlers
    , show_message

    // DEBUG
    , edit_input_index
    , get_checked
    , get_note_rows_count
    , input_check_empty_state
    , is_last_note_index
    , poll_input_text
    , render_state
    , standout_note_at_index
    , update_notes_trashed_BUTTON

    , clr_editing_note_index
    , set_editing_note_index

};
//}}}
})();
// ⚠ EXPORT {{{
export { VIEW }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . VIEW = VIEW;
//}}}
/* 🚧 TEST {{{
//FIXME
j0"*y}
js_log.tagging(true,"VIEW");
VIEW.onclick_SAVE()
VIEW.onclick_SAVE({})
VIEW.onclick_SAVE({ content: "TEXT"}                  )
VIEW.onclick_SAVE({                      index:     2})
VIEW.onclick_SAVE({ content: "TEST0"   , index:     0})
VIEW.onclick_SAVE({ content: "TEST1"   , index:     1})
VIEW.onclick_SAVE({ content: "TEST-1"  , index:    -1})
VIEW.onclick_SAVE({ content: "TEST10"  , index:    10})
VIEW.onclick_SAVE({ content: "TESTNaN" , index: "NaN"})
js_log.tagging(false);

}}}*/
