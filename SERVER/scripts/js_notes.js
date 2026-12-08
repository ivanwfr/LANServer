//┌─────────────┬─────────┬─────────┬─────────┬────────────────────────────┐
//│ js_NOTES.js │ N_PROXY │ N_ARRAY │ N_FETCH │      ● _TAG (261207:22h:06)
//└─────────────┴─────────┴─────────┴─────────┴────────────────────────────┘
// ⚠ IMPORT {{{

/* exported N_PROXY     */
/* globals  BUS         */
/* globals  VIEW        */
/* globals  VINPUT      */
/* globals  js_log      */
/* globals  js_store    */
import {    BUS         } from "./js_BUS.js"
import {    VIEW        } from "./js_VIEW.js"       // (1)
import {    VINPUT      } from "./js_VINPUT.js"
import {    js_log      } from "./js_log.js"
import {    js_store    } from "./js_store.js"

// (1) **TODO**: VIEW should get nArray as a message payload

//}}}*/
// 🟤 N_PROXY {{{
let N_PROXY = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🟤N_PROXY\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */
js_log.register( { module_name : "N_PROXY"
                 , module_num  : 4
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

let LBB = lbB+lf1+"; background-color: #210; border: 3px inset #A50;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       N_PROXY_DELETE_LAST_AUTO_SAVE
    ,         N_ARRAY_ADD
    ,         N_ARRAY_UPDATE
    ,         N_PROXY_REQUEST_UPLOAD
    ,         LOCAL_STORE_ITEM       /* eslint-disable-line no-unused-vars */
    ,         VIEW_LAYOUT_NOTES      /* eslint-disable-line no-unused-vars */
      } = BUS.EVENTS;
//}}}
/*🟤 LOAD {{{*/
let onload = function()
{
// ⚠ log {{{
let caller = "onload";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    BUS.on(N_PROXY_REQUEST_UPLOAD, request_server_upload);
};
/*}}}*/
//🔴 GUI {{{
/*● add_notes_GUI {{{*/
// ⚠ log {{{
let note_DETAILS;
let note_input_TA;
let note_save_BUTTON;
let notes_trashed_BUTTON;
let notes_TABLE;
//}}}
let add_notes_GUI = function(args)
{
    note_DETAILS         = args.note_DETAILS;
    note_input_TA        = args.note_input_TA;
    note_save_BUTTON     = args.note_save_BUTTON;
    notes_trashed_BUTTON = args.notes_trashed_BUTTON;
    notes_TABLE          = args.notes_TABLE;
};
/*}}}*/
/*● standout_note_at_index {{{*/
// ⚠ log {{{
let standout_note_index;
//}}}
let standout_note_at_index = function(index)
{
    index    = parseInt(index);
    if(index < 0)
        index = standout_note_index;

    // clip at last note
    let last_index = N_PROXY.get_NOTES_count() - 1;
    if( index > last_index)
        index = last_index;

    // fallback to last standout_note_index

    if(   N_ARRAY.is_last_note_index(index)
       && N_ARRAY.is_last_note_AUTO_SAVE() )
        index = standout_note_index;

    if(index >= 0)
    {
        standout_note_index = index;

        note_scrollIntoView( index );
    }
};
/*}}}*/
/*_ note_scrollIntoView {{{*/
let note_scrollIntoView = function(index=-1)
{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ CLEAR CURRENT STANDOUT NOTE ROW                ● @see ./style/notes.css
    //└────────────────────────────────────────────────────────────────────────┘
    document.querySelectorAll(".standout").forEach((el) => el.classList.remove("standout"));

    index     = parseInt( index );
    if( index < 0)
        return;

    let              index_max = N_PROXY.get_NOTES_count() - 1;
    index = Math.min(index_max, index);

    let tr = notes_TABLE.firstElementChild.children[ index ];
    if( tr ) {
        tr.classList.add("standout");
        scroll_TR_intoView( tr );
    }
};
/*}}}*/
/*_ scroll_TR_intoView {{{*/
/* debounce timeout {{{*/
let SCROLL_TR_INTOVIEW_DELAY = 500;
let scroll_TR_intoView_timeout;
let scroll_TR_intoView = function(tr)
{
    if(scroll_TR_intoView_timeout)
        clearTimeout( scroll_TR_intoView_timeout );

       scroll_TR_intoView_timeout
        =  setTimeout( scroll_TR_intoView_handler , SCROLL_TR_INTOVIEW_DELAY, tr);
};
/*}}}*/
let scroll_TR_intoView_handler = function(tr)
{
/* ⚠ log {{{*/
let caller = "scroll_TR_intoView_handler";
if(tag_this) log(MODULE+caller+"%c\t"+ellipsis(tr.textContent.trim(),50), LBB, lb0+lf4);

    scroll_TR_intoView_timeout = null;
/*}}}*/
    // Do not scroll when notes dialog is closed {{{
    if(!note_DETAILS || !note_DETAILS.open)
        return;
    //}}}
    // Get the nearest scrollable ancestor (vertical only, predictable DOM) {{{
    let        box = getClosestScrollableAncestor( tr );
    if(       !box ) return;

    let   row_rect =  tr.getBoundingClientRect();
    let   box_rect = box.getBoundingClientRect();
    //}}}
    // Scroll [parent top] near [row top] {{{
    let offset_old  = parseInt(row_rect.top - box_rect.top     );
    let offset_new  = parseInt(  offset_old - box_rect.height/2);
    //}}}
    // [tr] is already fully visible, no scroll required {{{
    if(   (row_rect.top    > box_rect.top)
       && (row_rect.bottom < box_rect.bottom)
    )
        return;
    let box_scrollY = box.scrollTop + offset_new;
    //}}}
/*{{{
log(".offset_old=["+ offset_old  +"]");
log(".offset_new=["+ offset_new  +"]");
log("box_scrollY=["+ box_scrollY +"]");
}}}*/
    // scrollTo {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ requestAnimationFrame to make sure the DOM has updated                 │
    //│ when this is triggered by a dynamic event                              │
    //└────────────────────────────────────────────────────────────────────────┘
    requestAnimationFrame(() => {
        box.scrollTo({ top: box_scrollY, behavior: "smooth" });
    });
    //}}}
};
/*}}}*/
/*_ getClosestScrollableAncestor {{{*/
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
/*_ update_summary {{{*/
let update_summary = function()
{
    let summary = note_DETAILS.firstElementChild;
    let   count = N_PROXY.get_NOTES_count();

    summary.childNodes[0].textContent = ""
        +     js_store.get_page_fileName()
        +" ("+   count +" note"+((count > 1) ? "s":"")+")"
        +" " +   N_FETCH.get_notes_loaded_from()
        ;
};
/*}}}*/
//}}}
//🟠 CLICK {{{
/*● onclick_SAVE {{{*/
let onclick_SAVE = function(payload)
{
// ⚠ log {{{
    let caller = "N_PROXY.onclick_SAVE ";
if(tag_this) log(MODULE+caller, LBB);
//}}}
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
    // CLEAR AUTO_SAVE NOTE {{{
    BUS.emit_OOB(N_PROXY_DELETE_LAST_AUTO_SAVE , payload, caller);

    //}}}
    // 1/2 UPDATE ● f(payload.index) {{{
    if(index >= 0) {
        BUS.emit(       N_ARRAY_UPDATE       , { index, text }             );
        BUS.emit(       N_PROXY_REQUEST_UPLOAD, "Note #"+(index+1)+" EDITED");
    }
    //}}}
    // 2/2 ADD {{{
    else {
        BUS.emit(       N_ARRAY_ADD          , {        text }             );
        index = N_PROXY.get_NOTES_count() - 1;
        BUS.emit(       N_PROXY_REQUEST_UPLOAD, "Note #"+(index+1)+ " ADDED");
    }
    //}}}
//    // STORE CLIENT-SIDE {{{
//    let nArray =        N_ARRAY.get_nArray();
//    payload    = { key: N_FETCH.get_notes_storage_key(), value: JSON.stringify(nArray) };
//    BUS.emit(           LOCAL_STORE_ITEM     , payload);
//    //}}}
//    // VIEW UPDATE NOTES TABLE {{{
//    payload    = { nArray, index, caller };
//    BUS.emit(           VIEW_LAYOUT_NOTES    , payload);
//    //}}}
};
/*}}}*/
/*● note_2_onclick_import ● onclick ● cb_BUTTON {{{*/
let note_2_onclick_import = function(e)
{
let caller = "N_PROXY.note_2_onclick_import ";
if(tag_this) log(MODULE+caller+" "+e.target.textContent, LBB);
    // IF INPUT IS EMPTY {{{
    let input_buffer = note_input_TA.value.trim();
    if(!input_buffer) {
        let placeholder = VIEW.PLACEHOLDER_IMPORT_PROMPT;
        center_input_placeholder(  placeholder
                                 , PLACEHOLDER_PROMPT_SHOW_TIME_MS);
        return;
    }

    // clear note_input_TA
    VINPUT.reset_input("note_2_onclick_import");

    //}}}
    //{{{
    //┌──────────────────────────────────────────────────┐
    //│ 🔴 Note #1                                       │
    //│ 2/4 AUTO-SAVE LOOP DONE DELETE TEMPORARY NOTE    │
    //│     if(N_PROXY.get_NOTES_count() && not...) │
    //│ ..replace with:                                  │
    //│     N_ARRAY.is_last_note_AUTO_SAVE      │
    //└──────────────────────────────────────────────────┘
    //}}}
    // cancel pending AUTO_SAVE message {{{
    if( N_ARRAY.is_last_note_AUTO_SAVE())
        note_6_onclick_delete(e, N_PROXY.get_NOTES_count()-1);

    //}}}
    // parse pasted lines {{{
    let lines = input_buffer.split("\n");
    let text  = "";
    let imported_notes_count = 0;
    for(let i = 0; i < lines.length; ++i)
    {
        let line = lines[i].trim();
        if(!line) continue;

        // 🟤 NEXT NOTE # ● SAVE CURRENT
        let matches = line.match(/Note +#?(\d)/i);
        if( matches )
        {
            // 🔴 FLUSH PENDING RECOLLECTED_NOTE
            if( text ) {
                N_ARRAY.import_note( { text , timestamp: Date.now() } );
                imported_notes_count += 1;
            }
            // 🟠 SKIP "Node #..." LINE
            text = "";
        }
        // next line of text
        else if( !line.includes( NOTE_H_SEP ) )
        {
            //┌────────────────────────────────────────────────────────────────────────────┐
            //│ FIRST LINE: Import should **auto-number** added notes
            //│ [ ] ...but not not those starting with a number marker
            //│       !match(/^\d+\s/)
            //└────────────────────────────────────────────────────────────────────────────┘
            if(!text && !line.match(/^ *\d+\. /))
            {
                text = (N_PROXY.get_NOTES_count() + 1) +". ";
            }
            text    += line+"\n";
        }
    }
    // 🟡 FLUSH PENDING RECOLLECTED_NOTE
    if( text ) {
        N_ARRAY.import_note( { text , timestamp: Date.now() } );
        imported_notes_count += 1;
    }

    //}}}
    // request_server_upload + layout_notes {{{
    if( imported_notes_count )
    {
        let reason = "Note (x"+ N_PROXY.get_NOTES_count() +") " +" IMPORTED";
        request_server_upload(                  reason);
      //BUS.emit(N_PROXY_REQUEST_UPLOAD,reason);

        // 🟢 SYNCHRONOUSLY UPLOAD NOTES TO SERVER
        reason = imported_notes_count +" NOTES IMPORTED";
        N_FETCH.upload_notes_to_server( reason );

        let placeholder
            = VIEW.PLACEHOLDER_IMPORT_REPORT
            . replace("{count}", imported_notes_count+" ");

        center_input_placeholder(  placeholder
                                 , PLACEHOLDER_REPORT_SHOW_TIME_MS);

        // UPDATE NOTES TABLE
        let index = -1;
        VIEW.layout_notes(N_ARRAY.get_nArray(), index, caller);

    }
    //}}}
};
/*}}}*/
/*● note_3_onclick_export ● onclick ● cb_BUTTON {{{*/
//{{{
const FOLD_OPEN = "{{{";
const FOLD_CLOSE= "}}}"; /* eslint-disable-line no-unused-vars */
const NOTE_H_SEP = " ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●"+FOLD_OPEN+"1";
//}}}
let note_3_onclick_export = function(e)
{
// ⚠ log {{{
let caller = "note_3_onclick_export";
if(tag_this) log(MODULE+caller+" "+e.target.textContent, LBB);
//}}}
    if(!N_PROXY.get_NOTES_count()) return;

    let buffer = N_ARRAY.get_nArray_buffer();

    VIEW.copy_to_clipboard( buffer );

    let placeholder
        = VIEW.PLACEHOLDER_EXPORT_REPORT
        .  replace("{count}", N_PROXY.get_NOTES_count()+" ");
    center_input_placeholder(placeholder, PLACEHOLDER_REPORT_SHOW_TIME_MS);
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
        text   = e.target.dataset.text || e.target.textContent;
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
/*}}}*/
//● note_4_onclick_check {{{
let note_4_onclick_check = function(e,index)
{
// ⚠ log {{{
let caller = "N_PROXY.note_4_onclick_check ";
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
        return null;
    }
    e.target.classList.remove("onShift");
    //}}}
    // TOGGLE NOTE CHECKED STATE {{{
    index       = parseInt( index );
    let checked = !N_ARRAY.get_checked(index);
    N_ARRAY.set_checked(index, checked);
    //}}}
    // SYNC NOTE CHECK STATE STYLE {{{
    e.target.classList.toggle("checked", checked);

    let is_AUTO_SAVE_note
        =  N_ARRAY.is_last_note_index(index)
        && N_ARRAY.is_last_note_AUTO_SAVE();

    e.target.closest("TR")
        .className =           "note_row "
        + (          checked ? " checked"  :"")  // NOTES TR STYLE *CHECK*
        + (is_AUTO_SAVE_note ? " AUTO_SAVE":""); // NOTES TR STYLE *AUTO_SAVE* (preserved)
    //}}}
    // ADJUST INPUT STYLE ● while editing checked note {{{
    if(VIEW.get_editing_note_index() == index)
        note_input_TA.classList.toggle("checked", checked);
    //}}}
    // *UPDATE* **CLIENT-SIDE** NOTE CHECK STATE {{{
    localStorage.setItem(N_FETCH.get_notes_storage_key(), JSON.stringify( N_ARRAY.get_nArray() ));

    //}}}
    // REQUEST **SERVER-SIDE** NOTE CHECK STATE *UPDATE* {{{
    request_server_upload(                "Note #"+(index+1)+" CHECKED");
  //BUS.emit(N_PROXY_REQUEST_UPLOAD,"Note #"+(index+1)+" CHECKED");

    // ... 🟢 UPLOAD NOTES TO SERVER (out-of-band from js_ticker's)
    let promise = N_FETCH.upload_notes_to_server();

// ⚠ log {{{
//log("🟡 note_4_onclick_check: "+ e.type);
//log("promise:", promise);
//}}}
    //}}}
    return promise;
};
//}}}
//● note_5_onclick_edit_text_index {{{
let note_5_onclick_edit_text_index = function(text,index)
{
// ⚠ log {{{
let caller = "note_5_onclick_edit_text_index";
//(tag_this) log(MODULE+caller+"%c e.type "+ e.type +"%c index "+ index, LBB, lb0+lf1, lb0+lf2);
if(tag_this) log(MODULE+caller+"%c"+ ellipsis(text,32) +"%c index "+ index, LBB, lb0+lf1, lb0+lf2);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    // STORE CURRENT INPUT CONTENT (to be restored by next reload) {{{
    VINPUT.input_save(caller);

    //}}}
    // TOGGLE OFF CURRENT EDIT {{{
    let editing_note_index  = VIEW.get_editing_note_index();
    if( editing_note_index >= 0)
    {
        // CLEAR INPUT
        VINPUT.reset_input(caller);

        // DISMISS CURRENT EDIT
        if(index == editing_note_index)
            return;
    }
    //}}}
    // ACTIVATE NEW EDIT [index] ● formerly *note_save_BUTTON* ATTRIBUTES {{{
    VIEW.set_editing_note_index( index );

    //}}}
    // CLEAR TEXTAREA EDIT PROMPT {{{
    N_PROXY.show_input_placeholder();

    //}}}
    VINPUT.value = text;
    // SET INPUT EDIT STYLE {{{
    note_input_TA.classList.remove("auto_insert_prefix");

    //}}}
    // STATE2_EDITING A [checked] NOTE (OR NOT) {{{
    if( N_ARRAY.get_checked(index)) note_input_TA.classList.add   ("checked");
    else                                     note_input_TA.classList.remove("checked");

    //}}}
};
//}}}
//● note_6_onclick_delete {{{
let note_6_onclick_delete = function(e,index)
{
// ⚠ log {{{
let caller = "N_PROXY.note_6_onclick_delete ";
if(tag_this) log(MODULE+caller+"%c e.type ["+e.type+"]%c index ["+index+"]", LBB, lbB, lbB);
//(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    // cancelBubble ● cancel container's click delegation {{{
    e.cancelBubble = true;

    //}}}
    // CLEAR INPUT WHEN [deleting_edited_note] {{{
    index =               parseInt(index);
    let   deleting_edited_note    = (index == VIEW.get_editing_note_index());
    let   deleting_AUTO_SAVE_note = (index == N_PROXY.get_NOTES_count()-1) && N_ARRAY.is_last_note_AUTO_SAVE();
    if(   deleting_edited_note
       || deleting_AUTO_SAVE_note
      )
        VINPUT.reset_input("note_6_onclick_delete");

    //}}}
    // REMOVE NOTE ● add to the *nArray_trashed array* {{{
    N_ARRAY.DELETE_nArray_index( index );
    update_notes_trashed_BUTTON();
    //}}}
    // UPDATE LOCAL STORAGE  ● EVEN FOR AUTO_SAVE_NOTE {{{
    if( N_PROXY.get_NOTES_count() )
        localStorage.setItem(   N_FETCH.get_notes_storage_key(), JSON.stringify( N_ARRAY.get_nArray() ));
    else
        localStorage.removeItem(N_FETCH.get_notes_storage_key());

    //}}}
    // UPDATE SERVER STORAGE ● NOT FOR deleting_AUTO_SAVE_note {{{
    if(!deleting_AUTO_SAVE_note)
    {
        request_server_upload(                "Note #"+(index+1)+" DELETED");
      //BUS.emit(N_PROXY_REQUEST_UPLOAD,"Note #"+(index+1)+" DELETED");

        // ... 🟢 SYNCHRONOUSLY UPLOAD NOTES TO SERVER
        N_FETCH.upload_notes_to_server();
    }
    //}}}
    // SYNC GUI  LAYOUT{{{
    VIEW.layout_notes(N_ARRAY.get_nArray(), index, caller);

    //}}}
    // WHILE EDITING ANOTHER NOTE ➔ ADJUST STANDOUT ● f( deleted note table row position ) {{{
    let editing_note_index  = VIEW.get_editing_note_index();
    if( editing_note_index >= 0)
    {
        if(index < editing_note_index)
            VIEW.set_editing_note_index(editing_note_index -1 );
        else
            VIEW.set_editing_note_index(editing_note_index    );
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
    // Show placeholder {{{
    show_input_placeholder();

    //}}}
    // PURGE DELETED NOTE ARRAY DURING   PURGE_DELETED_NOTES_PROMPT COOLDOWN {{{
    if( notes_trashed_BUTTON.textContent == PURGE_DELETED_NOTES_PROMPT)
    {
        VINPUT.value = "";
        N_ARRAY.DELETE_nArray_trashed_index(-1);
        update_notes_trashed_BUTTON();
    }
    // DISPLAY DELETED NOTE AS A BUFFER TO IMPORT {{{
    //}}}
    else {
        VINPUT.value = N_ARRAY.get_nArray_trashed_buffer() +"\n";

        prompt_purge_deleted_notes_BUTTON();
    }
    //}}}
};
/*}}}*/
//}}}
//🟡 PRIVATE {{{
// const {{{
const PLACEHOLDER_PROMPT_SHOW_TIME_MS =  5000;
const PLACEHOLDER_REPORT_SHOW_TIME_MS = 10000;
//}}}
/*_ prompt_purge_deleted_notes_BUTTON {{{*/
//{{{
const PURGE_DELETED_NOTES_PROMPT = "PURGE DELETED NOTES";

//}}}
let prompt_purge_deleted_notes_BUTTON = function()
{
    // SHOW HOW TO CLEAR DELETED NOTES
    notes_trashed_BUTTON.classList.add("purge_deleted_notes");    // SERVER/style/notes.css
    notes_trashed_BUTTON.textContent = PURGE_DELETED_NOTES_PROMPT;

    setTimeout(() => {
        notes_trashed_BUTTON.classList.remove("purge_deleted_notes");
        notes_trashed_BUTTON.textContent
            = N_ARRAY.get_nArray_trashed_length()
            + " deleted note"+ ((N_ARRAY.get_nArray_trashed_length() > 1) ? "s":"");
    }, 2000);
};
/*}}}*/
/*_ update_notes_trashed_BUTTON {{{*/
let update_notes_trashed_BUTTON = function()
{
    let nArray_trashed_length = N_ARRAY.get_nArray_trashed_length();
// ⚠ log {{{
let caller = "update_notes_trashed_BUTTON";
if(tag_this) log(MODULE+caller+" nArray_trashed_length = "+nArray_trashed_length, LBB);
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
/*}}}*/
/*_ delete_LAST_AUTO_SAVE {{{*/
let delete_LAST_AUTO_SAVE = function()
{
// ⚠ log {{{
let caller = "N_PROXY.delete_LAST_AUTO_SAVE ";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    if( N_ARRAY.delete_LAST_AUTO_SAVE() )
    {
        // THEN UPDATE VIEW NOTES_TABLE
        let standout_index = -1;
        VIEW.layout_notes(N_ARRAY.get_nArray(), standout_index, caller);
    }
};
/*}}}*/
/*_ request_server_upload ● ADDED ● EDITED ● false {{{*/
// const {{{
const UPLOAD_PENDING = "🚧 UPLOAD to server still pending";
const UPLOAD_IN_SYNC = "✅ IN-SYNC with server notes";
//}}}
let request_server_upload = function(upload_reason=undefined)
{
// ⚠ log {{{
let caller = "request_server_upload";
if(tag_this) log(MODULE+caller+"("+(upload_reason || UPLOAD_IN_SYNC)+")", LBB);
//}}}
    // STATUS ● UPDATE PENDING .. f(  upload_reason ) {{{
    if( upload_reason )
    {
        note_save_BUTTON.classList.remove("notes_uploaded");    // green ➔ red  border
        VIEW.show_status( UPLOAD_PENDING );

        N_FETCH.upload_notes_to_server( upload_reason );
    }
    //}}}
    // STATUS ● UPDATE IN SYNC .. f( !upload_reason ) {{{
    else {
        note_save_BUTTON.classList.add   ("notes_uploaded");    // red ➔ green  border
        VIEW.show_status( UPLOAD_IN_SYNC );

        //**TODO** [HANDLE SHOWING SYNC FAILURE]

        //┌─────────────────────────────┐
        //│ START THE ASYNC UPDATE LOOP
        //└─────────────────────────────┘
        if(!N_FETCH.upload_notes_to_server_started() )
            N_FETCH.upload_notes_to_server();
    }
    //}}}
};
/*}}}*/
/*_ center_input_placeholder {{{*/
let center_input_placeholder = function(placeholder,delay)
{
    note_input_TA.setAttribute( "placeholder", placeholder);

    note_input_TA.classList.add("center_input_placeholder");

    setTimeout(show_input_placeholder, delay);
};
/*}}}*/
/*_ show_input_placeholder {{{*/
let show_input_placeholder = function()
{
let caller = "show_input_placeholder";
if(tag_this) log(MODULE+caller, LBB);

    note_input_TA.setAttribute(    "placeholder", VIEW.PLACEHOLDER_CREATE_PROMPT);

    note_input_TA.classList.remove("center_input_placeholder");
};
/*}}}*/
/*_ formatDate {{{*/
let formatDate = function(timestamp)
{
  let date   = new Date(timestamp);

  let year   = String(date.getFullYear ()    ).slice(-2);
  let month  = String(date.getMonth    () + 1).padStart(2, "0");
  let day    = String(date.getDate     ()    ).padStart(2, "0");
  let hour   = String(date.getHours    ()    ).padStart(2, "0");
  let minute = String(date.getMinutes  ()    ).padStart(2, "0");

  return `${year}${month}${day}:${hour}.${minute}`;
};
/*}}}*/
//}}}
// ⚠ PUBLIC {{{
    return { name: "N_PROXY"
        // *LOAD* {{{
        //┌────────────────────────────────────────────────────────────────────┐
        ,    onload
        //│ N_FETCH.onload
        //└────────────────────────────────────────────────────────────────────┘
        //}}}
        // *VIEW GUI* {{{
        //┌────────────────────────────────────────────────────────────────────┐
        ,    add_notes_GUI
        //│ ● VIEW         onload
        //│ ● VIEW         add_notes_GUI
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    update_summary
        //│ ● VIEW          layout_notes
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        //│ *NOTE iNPUT*
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    center_input_placeholder
        //│ ● N_PROXY         note_2_onclick_import
        //│ ● N_PROXY         note_3_onclick_export
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    show_input_placeholder
        //│ ● VINPUT        input_listener
        //│ ● N_PROXY         note_5_onclick_edit_text_index
        //│ ● N_PROXY         note_7_onclick_purge
        //│ ● N_PROXY         center_input_placeholder
        //└────────────────────────────────────────────────────────────────────┘
        //}}}
        // *NOTE TABLE* {{{
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_scrollIntoView
        //│ ● js_VIEW       standout_note_at_index
        //│ ● js_VINPUT     input_load
        //│ ● js_VINPUT     input_load
        //│ ● N_PROXY         standout_note_at_index
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    scroll_TR_intoView
        //│ ● N_PROXY           note_scrollIntoView
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    standout_note_at_index
        //│ ● js_VIEW       layout_notes
        //│ ● js_VIEW       set_editing_note_index
        //└────────────────────────────────────────────────────────────────────┘
        //}}}
        // *VIEW onclick onchange* {{{
        //┌────────────────────────────────────────────────────────────────────┐
        ,    onclick_SAVE
        //│ ● MODEL         save
        //│ ● VIEW          document_on_visibilitychange
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_2_onclick_import
        //│ ● VIEW          onload              → onclick
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_3_onclick_export
        //│ ● VIEW          onload              → onclick
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_3_onclick_select
        //│ ● js_VIEW       onload label          → onclick
        //│ ● js_VIEW       onload select         → onchange
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_4_onclick_check
        //│ ● js_MODEL      check                 → onclick
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_5_onclick_edit_text_index
        //│ ● js_MODEL      edit
        //│ ● js_VIEW       render
        //│ ● js_VINPUT     input_load
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_6_onclick_delete
        //│ ● js_MODEL      remove
        //│ ● js_VIEW       save_note_auto
        //│ ● N_PROXY         note_2_onclick_import → onclick
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    note_7_onclick_purge
        //│ ● js_VIEW       onload                → onclick
        //└────────────────────────────────────────────────────────────────────┘
        //}}}
        // *SERVER UPLOAD DOWNLOAD* {{{
        //┌────────────────────────────────────────────────────────────────────┐
        ,    request_server_upload
        //│ ● N_PROXY       onclick_SAVE
        //│ ● N_PROXY       note_2_onclick_import
        //│ ● N_PROXY       note_4_onclick_check
        //│ ● N_PROXY       note_6_onclick_delete
        //│ ● N_FETCH      upload_notes_to_server
        //└────────────────────────────────────────────────────────────────────┘
        //}}}
        // *N_ARRAY* 🚧🚧 ⚠  🚧 ** only accessed by N_PROXY ** 🚧 🚧🚧 {{{
        //┌────────────────────────────────────────────────────────────────────┐
        ,    delete_LAST_AUTO_SAVE
        //│ ● N_PROXY       onclick_SAVE
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    get_nArray      : () => N_ARRAY.get_nArray()
        ,    get_NOTES_count : () => N_ARRAY.get_nArray().length - (N_ARRAY.is_last_note_AUTO_SAVE() ? 1: 0)
        //│ ● N_FETCH     load_saved_notes
        //│ ● js_MODEL    edit
        //│ ● js_VIEW     get_input_auto_insert_prefix
        //│ ● js_VIEW     is_input_same_as_last_AUTO_SAVE
        //│ ● js_VIEW     is_input_same_as_original
        //│ ● js_VIEW     note_scrollIntoView
        //│ ● js_VIEW     save_note_auto
        //│ ● js_VIEW     set_editing_note_index
        //│ ● js_VIEW     standout_note_at_index
        //│ ● js_VINPUT   input_load
        //│ ● N_PROXY       delete_LAST_AUTO_SAVE
        //│ ● N_PROXY       formatDate
        //│ ● N_PROXY       import_note
        //│ ● N_PROXY       load_server_notes
        //│ ● N_PROXY       onclick_SAVE
        //│ ● N_PROXY       note_2_onclick_import
        //│ ● N_PROXY       note_4_onclick_check
        //│ ● N_PROXY       note_6_onclick_delete
        //│ ● N_PROXY       update_summary
        //│ ● N_PROXY       upload_notes_to_server
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    is_last_note_AUTO_SAVE : () => N_ARRAY.is_last_note_AUTO_SAVE()
        //│ js_VIEW       standout_note_at_index
        //│ js_VIEW       save_note_auto
        //│ js_VIEW       save_note_auto
        //│ js_VIEW       get_input_auto_insert_prefix
        //│ N_PROXY         standout_note_at_index
        //│ N_PROXY         note_2_onclick_import
        //│ N_PROXY         note_4_onclick_check
        //│ N_PROXY         note_6_onclick_delete
        //│ N_PROXY         formatDate
        //│ N_PROXY         delete_LAST_AUTO_SAVE
        //└────────────────────────────────────────────────────────────────────┘
        //}}}
        // ⚠ UTIL {{{
        ,    formatDate
        ,    NOTE_H_SEP
        //}}}
    };
//}}}
})();
// ⚠ EXPORT {{{
export { N_PROXY }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . N_PROXY = N_PROXY; // exposed to inline onclick handlers
//}}}
//}}}
// 🔴 N_ARRAY {{{
//┌────────────────────────────────────────────────────────────────────────────┐
//│ 🚧 ** only accessed by N_PROXY **
//└────────────────────────────────────────────────────────────────────────────┘
let N_ARRAY = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🟤N_ARRAY\t\t● ";
let log_this = false;
let tag_this = false || log_this;
// ⚠ log {{{
/* eslint-disable no-unused-vars */
js_log.register( { module_name : "N_ARRAY"
                 , module_num  : 4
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

let LBB = lbB+lf7+"; background-color: #000; border: 3px inset #A50;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       N_PROXY_DELETE_LAST_AUTO_SAVE
    ,         N_ARRAY_ADD
    ,         N_ARRAY_UPDATE
} = BUS.EVENTS;

//}}}
// ⚠ PRIVATE ● nArray ● nArray_trashed {{{
let nArray          = [];
let nArray_trashed  = [];

//}}}
/*◯  LOAD {{{*/
let onload = function()
{
// ⚠ log {{{
let caller = "onload";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    BUS.on(N_PROXY_DELETE_LAST_AUTO_SAVE, delete_LAST_AUTO_SAVE);
    BUS.on(N_ARRAY_ADD                , (payload) => add   (                payload.text ), "N_PROXY.add"   );
    BUS.on(N_ARRAY_UPDATE             , (payload) => update( payload.index, payload.text ), "N_PROXY.update");
};
/*}}}*/
// 🔴 AUTO_SAVE_LAST {{{
/*_ delete_LAST_AUTO_SAVE {{{*/
let delete_LAST_AUTO_SAVE = function()
{
// ⚠ log {{{
let caller = "delete_LAST_AUTO_SAVE";
if(tag_this) log(MODULE+caller+"%c nArray.length = "+ nArray.length, LBB, lbB);
//}}}
    if( !is_last_note_AUTO_SAVE()  )
    {
if(tag_this) log(MODULE+caller+"%c NO AUTO SAVE NOTE TO DELETE", LBB, lbB+lf8);

        return false;
    }
    else {
if(tag_this) log(MODULE+caller+"%c DELETING AUTO SAVE NOTE #"+(nArray.length-1), LBB, lbB+lf3);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

        nArray.splice(nArray.length-1, 1);
        return true;
    }
};
/*}}}*/
/*_ is_last_note_index {{{*/
let is_last_note_index = function(index)
{
    return (        index >= 0        )
        && (nArray.length >  0        )
        && (nArray.length == (index-1))
    ;
};
/*}}}*/
/*_ is_last_note_AUTO_SAVE {{{*/
let is_last_note_AUTO_SAVE_evidence_cache;
let is_last_note_AUTO_SAVE = function()
{
// ⚠ log {{{
let caller = "is_last_note_AUTO_SAVE";
    let is_last_note_AUTO_SAVE_evidence;
//}}}

    if(!nArray.length)
        is_last_note_AUTO_SAVE_evidence = "NO SAVED NOTES YET";

    else if(!nArray[nArray.length-1].text.startsWith(VIEW.AUTO_SAVE_TAG))
        is_last_note_AUTO_SAVE_evidence = "NO AUTO_SAVE_TAG IN LAST NOTE";

// ⚠ log some change {{{
if(is_last_note_AUTO_SAVE_evidence != is_last_note_AUTO_SAVE_evidence_cache)
{
// ⚠ log {{{
if(tag_this) log(MODULE+caller+"%c "+(is_last_note_AUTO_SAVE_evidence ? is_last_note_AUTO_SAVE_evidence:"YES, IT IS!"), LBB, lbB);
//}}}
    is_last_note_AUTO_SAVE_evidence_cache = is_last_note_AUTO_SAVE_evidence;
}
//}}}
    return  (is_last_note_AUTO_SAVE_evidence == undefined); // ...return **No evidence why not**
};
/*}}}*/
//}}}
// 🟤 SET ● GET {{{
// nArray {{{
let set_nArray               = function(data) { nArray               = data; };
let get_nArray_length        = function()     { return nArray       .length; };

/*_ get_nArray_buffer {{{*/
let get_nArray_buffer = function()
{
    let buffer = "";
    let index  =  1;
    nArray.forEach((note) => buffer += (note.checked ? "✓":"□")             +" "
                   +                   "Note "+ String(index++).padStart(3) +" "
                   +                   N_PROXY.formatDate( note.timestamp )         +" "
                   +                   N_PROXY.NOTE_H_SEP                           +"\n"
                   +                   note.text                            +"\n\n"
                  );

    return buffer.trim();
};
/*}}}*/
//}}}
// nArray_trashed {{{
let get_nArray_trashed_length = function()     { return nArray_trashed.length; };
/*_ get_nArray_trashed_buffer {{{*/
let get_nArray_trashed_buffer = function()
{
    let buffer = "";
    let index  =  1;
    nArray_trashed
        .forEach(  (note) => buffer += ""
                 + (note.checked ? "✓":"□")             +" "
                 + "Note "+ String(index++).padStart(3) +" "
                 + N_PROXY.formatDate( note.timestamp )   +" "
                 + N_PROXY.NOTE_H_SEP                     +"\n"
                 + note.text                            +"\n\n"
                );

    return buffer.trim();
};
/*}}}*/
//}}}
/*  get_nArray_body {{{*/
let get_nArray_body = function(notes_storage_key)
{
    let body = JSON.stringify( { notes_storage_key , nArray } );

if(tag_this) log( JSON.parse( body ) );
    return body;
};
/*}}}*/
//}}}
// 🟠 CHECKED {{{
/*_ get_checked {{{*/
let get_checked = function(index)
{
    index = parseInt(index);
    if(     index < 0             ) return false;
    else if(index >= nArray.length) return false;
    else                            return nArray[index].checked;
};
/*}}}*/
/*_ set_checked {{{*/
let set_checked = function(index,state)
{
    if(         index <  0            ) return;
    else if(    index >= nArray.length) return;
    else nArray[index].checked = state;
};
/*}}}*/
//}}}
// 🟡 DELETE ● ADD ● UPDATE {{{
/*_ DELETE_nArray_index {{{*/
let DELETE_nArray_index = function(index)
{
// ⚠ log {{{
let caller = "DELETE_nArray_index";
if(tag_this) log(MODULE+caller+"%c #"+ (index+1), LBB, lbB);
//}}}
    let  deleted_note = nArray.splice(index, 1)[0];

    if( !deleted_note.text.startsWith(VIEW.AUTO_SAVE_TAG) )
        nArray_trashed.push( deleted_note );
    return nArray_trashed.length;
};
/*}}}*/
/*_ DELETE_nArray_trashed_index {{{*/
let DELETE_nArray_trashed_index = function(index)
{
// ⚠ log {{{
let caller = "DELETE_nArray_trashed_index";
if(tag_this) log(MODULE+caller+"%c #"+ (index+1), LBB, lbB);
//}}}
    index    = parseInt(index);
    if(index < 0) nArray_trashed = [];
    else          nArray_trashed.splice(index, 1);
};
/*}}}*/
/*_ add {{{*/
let add = function(text)
{
    nArray.push({ text, timestamp: Date.now() });
// ⚠ log {{{
let caller = "add";
if(tag_this) log(MODULE+caller+"%c #"+ nArray.length, LBB, lbB);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    return nArray.length - 1;
};
/*}}}*/
/*_ update {{{*/
let update = function(index,text)
{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ADD A NEW NOTE WHEN UPDATE-INDEX IS OUT OF RANGE
    //└────────────────────────────────────────────────────────────────────────┘
    if((nArray.length == 0) || (nArray.length <= index))
        return add(text);

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● UPDATE TEXT
    //│ ● KEEP   CHECK
    //│ ● KEEP   TIMESTAMP
    //└────────────────────────────────────────────────────────────────────────┘
    nArray.splice(index, 1, { checked: nArray[index].checked
        ,                        text
        ,                   timestamp: nArray[index].timestamp
    });

// ⚠ log {{{
let caller = "update";
if(tag_this) log(MODULE+caller+"%c #"+ (index+1), LBB, lbB);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    return index;
};
/*}}}*/
/*_ import_note {{{*/
let import_note = function(imported_note)
{
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ADD A NEW NOTE ● RESTORING FROM ONE OF THE DELETED NOTE
    //└────────────────────────────────────────────────────────────────────────┘
    nArray.push                        ( imported_note );
// ⚠ log {{{
let caller = "import_note";
if(tag_this) log(MODULE+caller+"%c #"+ nArray.length, LBB, lbB);
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ WHEN RESTORING A DELETED NOTE, REMOVE IT FROM THE DELETED NOTES ARRAY
    //└────────────────────────────────────────────────────────────────────────┘
    DELETE_nArray_trashed_imported_note( imported_note );
};
/*}}}*/
//}}}
// PRIVATE ● DELETE_nArray_trashed_imported_note {{{
/*_ DELETE_nArray_trashed_imported_note {{{*/
let DELETE_nArray_trashed_imported_note = function(imported_note)
{
// ⚠ log {{{
let caller = "DELETE_nArray_trashed_imported_note";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    let imported_text
        = imported_note.text.trim();

    for(let index = 0; index < nArray_trashed.length; ++index)
    {
        if( nArray_trashed[index].text.includes( imported_text ))
        {
            DELETE_nArray_trashed_index( index );
            return;
        }
    }
};
/*}}}*/
//}}}
// ⚠ PUBLIC {{{
return { name: "N_ARRAY"
    // *LOAD*         ● onload {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    onload
    //│ N_FETCH.onload
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // *SET*          ● add     ● update    ● import) {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , set_nArray
    //│ N_PROXY  load_server_notes
    //│ N_PROXY  load_client_notes
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , add
    //│ N_PROXY  onclick_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , update
    //│ N_PROXY  onclick_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , import_note
    //│ N_PROXY  note_2_onclick_import
    //│ N_PROXY  note_2_onclick_import
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // *CHECK*        ● set     ● get {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , set_checked
    //│ N_PROXY  note_4_onclick_check
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_checked
    //│ N_PROXY  note_4_onclick_check
    //│ N_PROXY  note_5_onclick_edit_text_index
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // *DELETE*       ● index   ● last      ● trashed {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , delete_LAST_AUTO_SAVE
    //│ N_PROXY  onclick_SAVE
    //│ N_PROXY  delete_LAST_AUTO_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , DELETE_nArray_index
    //│ N_PROXY  note_6_onclick_delete
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , DELETE_nArray_trashed_index
    //│ N_PROXY  note_7_onclick_purge
    //│ N_PROXY  DELETE_nArray_trashed_imported_note
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // *AUTO_SAVE*    ● last    ● index {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , is_last_note_AUTO_SAVE
    //│ js_VIEW     standout_note_at_index
    //│ js_VIEW     save_note_auto
    //│ js_VIEW     save_note_auto
    //│ js_VIEW     get_input_auto_insert_prefix
    //│ N_PROXY       standout_note_at_index
    //│ N_PROXY       note_2_onclick_import
    //│ N_PROXY       note_4_onclick_check
    //│ N_PROXY       note_6_onclick_delete
    //│ N_PROXY       formatDate
    //│ N_PROXY       delete_LAST_AUTO_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , is_last_note_index
    //│ N_PROXY  standout_note_at_index
    //│ N_PROXY  note_4_onclick_check
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // *GET*          ● array   ● trashed    ● length    ● buffer    ● body {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_body
    //│ N_FETCH  upload_notes_to_server
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray()            { return nArray;        }
    //│ N_FETCH  load_saved_notes
    //│ N_FETCH  upload_notes_to_server
    //│ N_PROXY   delete_LAST_AUTO_SAVE
    //│ N_PROXY   formatDate
    //│ N_PROXY   load_server_notes
    //│ N_PROXY   onclick_SAVE
    //│ N_PROXY   note_2_onclick_import
    //│ N_PROXY   note_4_onclick_check
    //│ N_PROXY   note_6_onclick_delete
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_buffer
    //│ N_PROXY  note_3_onclick_export
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_length
    //│ N_FETCH  upload_notes_to_server
    //│ N_PROXY   load_client_notes
    //│ N_PROXY   load_server_notes
    //│ N_PROXY   onclick_SAVE
    //│ N_PROXY   note_2_onclick_import
    //│ N_PROXY   note_3_onclick_export
    //│ N_PROXY   note_6_onclick_delete
    //│ N_PROXY   note_scrollIntoView
    //│ N_PROXY   standout_note_at_index
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_trashed()     { return nArray_trashed; }
    //│ N_PROXY  DELETE_nArray_trashed_imported_note
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_trashed_buffer
    //│ N_PROXY  note_7_onclick_purge
    //│ N_PROXY  update_notes_trashed_BUTTO
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_trashed_length
    //│ N_PROXY  prompt_purge_deleted_notes_BUTTON
    //│ N_PROXY  note_7_onclick_purge
    //│ N_PROXY  update_notes_trashed_BUTTON
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
};
//}}}
})();
// ⚠ EXPORT {{{
export { N_ARRAY }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . N_ARRAY = N_ARRAY; // exposed to inline onclick handlers
//}}}
//}}}
// 🟠 N_FETCH {{{
let N_FETCH = (function() {
// ⚠ INTERN log {{{
const MODULE = "%c🟤N_FETCH\t\t● ";
let log_this = false;
let tag_this = false || log_this;
//{{{
/* eslint-disable no-unused-vars */
js_log.register( { module_name : "N_FETCH"
                 , module_num  : 1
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

let LBB = lbB+lf1+"; background-color: #210; border: 3px inset #A50;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
/*● load_saved_notes {{{*/
// ⚠ log {{{
let notes_loaded_from;

//}}}
let load_saved_notes = function()
{
// ⚠ log {{{
let caller = "N_FETCH.load_saved_notes";
    let notes_storage_key = get_notes_storage_key();
if(tag_this) log(MODULE+caller+" "+ notes_storage_key, LBB);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    let promise = fetch("/fetch_notes?notes_storage_key="+notes_storage_key)
        .then (( res  ) => res.json())
        .then (( data ) => load_server_notes(data))
        .catch(( err  ) => {
            //┌────────────────────────────────────────────────────────────────┐
            //│ NO SAVED NOTES FOR THIS URL YET
            //└────────────────────────────────────────────────────────────────┘
            if(tag_this) log("Could not retrieve notes from server:\n", err);
            //┌────────────────────────────────────────────────────────────────┐
            //│ FALLBACK TO CLIENT-SIDE localStorage
            //└────────────────────────────────────────────────────────────────┘
            load_client_notes();
            //┌────────────────────────────────────────────────────────────────┐
            //│ VIEW render notes table
            //└────────────────────────────────────────────────────────────────┘
            let index = -1;
            VIEW.layout_notes(N_ARRAY.get_nArray(), index, caller+": "+ notes_loaded_from);
            //┌────────────────────────────────────────────────────────────────┐
            //│ RESTORE INPUT content from previous session
            //└────────────────────────────────────────────────────────────────┘
            VINPUT.input_load();
        });
// ⚠ log {{{
if(log_this) log("promise:", promise);
//}}}
    return promise;
};
/*}}}*/
/*_ load_server_notes {{{*/
let load_server_notes = function(data)
{
// ⚠ log {{{
let caller = "N_FETCH.load_server_notes ";
if(tag_this) log(MODULE+caller +" (data "+ (typeof data[0]) +"): "
                 +((typeof data[0] == "object") ? Object.keys(data[0])
                   :                                          data[0]), LBB);
//(tag_this && data[0]) log("\t%c Note #1:", LBB, data[0]);
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ FETCH SERVER-SIDE NOTES ARRAY
    //└────────────────────────────────────────────────────────────────────────┘
    if(Array.isArray(data) && data.length)
    {
if(tag_this) log("\t%c"+(data.length)+" notes loaded from server", LBB);

        notes_loaded_from = "✅ from server";
        N_ARRAY.set_nArray( data );

        // BACKUP SERVER-SIDE NOTES INTO localStorage
        if( N_PROXY.get_NOTES_count() )
            localStorage.setItem(   get_notes_storage_key(), JSON.stringify(N_ARRAY.get_nArray()));
        else
            localStorage.removeItem(get_notes_storage_key());

 //     BUS.emit(BUS.N_FETCH_NOTES_LOADED, { data, notes_loaded_from });
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ FALLBACK TO CLIENT-SIDE localStorage
    //└────────────────────────────────────────────────────────────────────────┘
    else {
        throw new Error("load_server_notes: server response was not an Note array");
      //notes_loaded_from = "❌ from device";
      //load_client_notes();
    }
    let index = -1;
    VIEW.layout_notes(N_ARRAY.get_nArray(), index, caller+": "+ notes_loaded_from);

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ note_input_TA may contain one of the saved note .. resume editing
    //└────────────────────────────────────────────────────────────────────────┘
    VINPUT.input_load();
};
/*}}}*/
/*_ load_client_notes {{{*/
let load_client_notes = function()
{
// ⚠ log {{{
let caller = "load_client_notes";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    let notes_storage_key = get_notes_storage_key();
    let data;
    try {
        data = JSON.parse(localStorage.getItem( notes_storage_key ) || "[]");
        N_ARRAY.set_nArray( data );
    }
    catch( ex ) {
        console.warn("load_client_notes("+notes_storage_key+")", ex);
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ Found some on device ● while none were fetched from server             │
    //└────────────────────────────────────────────────────────────────────────┘
    if( N_PROXY.get_NOTES_count() )
    {
        if(!notes_loaded_from)
            notes_loaded_from   = "❌ missing on server!";
    }
    else {
        if(!notes_loaded_from)
            notes_loaded_from   = "…nothing yet for this file";
    }

    BUS.emit(BUS.N_FETCH_NOTES_LOADED, { data, notes_loaded_from });
};
/*}}}*/
/*● get_notes_storage_key {{{*/
let get_notes_storage_key = function()
{
    return "notes__"+ js_store.get_page_storage_key();
};
/*}}}*/
/*_ upload_pending_reason {{{*/
let upload_pending_reason;

//}}}
/*● upload_notes_to_server {{{*/
// ⚠ log {{{
const UPLOAD_NOTES_INTERVAL_MS = 5000;

let upload_notes_to_server_timeout;
//}}}
let upload_notes_to_server = function(reason)
{
// ⚠ log {{{
let caller = "upload_notes_to_server";
//}}}
    upload_pending_reason = reason;
    // SCHEDULE NEXT UPDATE {{{
    if( upload_notes_to_server_timeout)  clearTimeout( upload_notes_to_server_timeout );
    /**/upload_notes_to_server_timeout =   setTimeout( upload_notes_to_server, UPLOAD_NOTES_INTERVAL_MS);

    //}}}
    // NOTES UNCHANGED or [upload_pending_reason] {{{
    let change_time = new Date( Date.now() ).toLocaleString();
    if(!upload_pending_reason )
    {
//(log_this) log(MODULE+caller+" ● ["+upload_pending_reason+"] ● Notes unchanged ["+ change_time +"]", LBB);

        return null;
    }
//log( JSON.stringify( N_ARRAY.get_nArray() ) );
    //}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● from upload_notes_to_server   localStorage redundant                 │
    //│ ● in   SERVER/server.js                                                │
    //│ ● **TODO**: ADD URL_KEY FIELD FOR PER-PAGE NOTES_FILE NAMES                │
    //└────────────────────────────────────────────────────────────────────────┘
// ⚠ log {{{
if(tag_this) log(MODULE+caller+": "+(reason || "ON SCHEDULED TIMEOUT"), LBB);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
if(log_this) log( " ▲ "+ upload_pending_reason       +"\n"
                 +" ● notes x"+ N_PROXY.get_NOTES_count() +"\n"
                 +" ● "+ change_time);

//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SEND *nArray* TO THE **SERVER**
    //└────────────────────────────────────────────────────────────────────────┘
    let body
        = N_ARRAY.get_nArray_body( N_FETCH.get_notes_storage_key() );
    let promise
        = fetch("/upload_notes"
          , {   method  :   "POST"
              , headers : { "Content-Type": "application/json; charset=utf-8" }
              , body })
    .then ((response) =>    response.json() )
    .then ((    data) => {
        if(tag_this) log("Notes upload status:", data);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

        N_PROXY.request_server_upload(          undefined);
      //BUS.emit(N_PROXY_REQUEST_UPLOAD,  undefined);
    })
    .catch((err) => { /* eslint-disable-line no-unused-vars */
        /*console.error("Notes upload failed:",  err);*/
    })
    ;

if(log_this) log("...UPLOADED: ["+ new Date( Date.now() ) +"]");
    return promise;
};
/*}}}*/
// ⚠ PUBLIC {{{
    return { name: "N_FETCH"
        //┌────────────────────────────────────────────────────────────────────┐
        ,   load_saved_notes
        //│ ● js_MODEL  load
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    upload_notes_to_server
        ,    upload_notes_to_server_started : () => !!upload_notes_to_server_timeout
        //│ ● N_PROXY     note_2_onclick_import
        //│ ● N_PROXY     note_4_onclick_check
        //│ ● N_PROXY     note_6_onclick_delete
        //│ ● N_PROXY     request_server_upload
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    get_notes_loaded_from: () => notes_loaded_from
        //│ ● N_PROXY     update_summary
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    get_notes_storage_key
        //│ ● N_FETCH    load_saved_notes
        //│ ● N_FETCH    upload_notes_to_server
        //│ ● N_PROXY     load_client_notes
        //│ ● N_PROXY     load_server_notes
        //│ ● N_PROXY     onclick_SAVE
        //│ ● N_PROXY     note_4_onclick_check
        //│ ● N_PROXY     note_6_onclick_delete
        //└────────────────────────────────────────────────────────────────────┘

        ,    get upload_pending_reason()       { return   upload_pending_reason; }
        ,    set upload_pending_reason(reason) { upload_pending_reason = reason; }
    };
//}}}
})();
// ⚠ EXPORT {{{
export { N_FETCH }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . N_FETCH = N_FETCH; // exposed to inline onclick handlers
//}}}
//}}}
/* 🚧 TEST {{{

j0"*y}
console.log( N_PROXY )
console.log( N_ARRAY )
console.log( N_FETCH )

j0"*y}
js_log.tagging(true,"N_PROXY");
N_PROXY.onclick_SAVE()
N_PROXY.onclick_SAVE({})
N_PROXY.onclick_SAVE({ content: "TEXT"}                  )
N_PROXY.onclick_SAVE({                      index:     2})
N_PROXY.onclick_SAVE({ content: "TEST0"   , index:     0})
N_PROXY.onclick_SAVE({ content: "TEST1"   , index:     1})
N_PROXY.onclick_SAVE({ content: "TEST-1"  , index:    -1})
N_PROXY.onclick_SAVE({ content: "TEST10"  , index:    10})
N_PROXY.onclick_SAVE({ content: "TESTNaN" , index: "NaN"})
js_log.tagging(false);

}}}*/
