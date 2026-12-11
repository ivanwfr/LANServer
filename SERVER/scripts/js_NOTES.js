//┌─────────────┬─────────┬─────────┬──────────────────────────────────────────┐
//│ js_NOTES.js │ N_ARRAY │ N_FETCH │                    ● _TAG (261210:23h:39)
//└─────────────┴─────────┴─────────┴──────────────────────────────────────────┘
// ⚠ IMPORT {{{

/* exported N_ARRAY     */
/* exported N_FETCH     */
/* globals  BUS         */
/* globals  MODEL       */
/* globals  VIEW        */
/* globals  VINPUT      */
/* globals  js_log      */
/* globals  js_store    */
import {    BUS         } from "./js_BUS.js"
import {    MODEL       } from "./js_MODEL.js"
import {    VIEW        } from "./js_VIEW.js"
import {    VINPUT      } from "./js_VINPUT.js"
import {    js_log      } from "./js_log.js"
import {    js_store    } from "./js_store.js"

//}}}
// 🔴 N_ARRAY {{{
//┌────────────────────────────────────────────────────────────────────────────┐
//│ 🚧 ** only accessed by N_ARRAY **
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
const {       N_ARRAY_ADD
    ,         N_ARRAY_DELETE_LAST_AUTO_SAVE
    ,         N_ARRAY_UPDATE
    ,         N_ARRAY_UPDATED
    ,         N_FETCH_DOWNLOAD
    ,         N_FETCH_REQUEST_UPLOAD
} = BUS.EVENTS;

//}}}
// ⚠ PRIVATE ● nArray ● nArray_trashed {{{
let nArray          = [];
let nArray_trashed  = [];

//}}}
//{{{
const FOLD_OPEN = "{{{";
const FOLD_CLOSE= "}}}"; /* eslint-disable-line no-unused-vars */
const NOTE_H_SEP = " ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ● ●"+FOLD_OPEN+"1";
//}}}
/*◯  LOAD {{{*/
let onload = function()
{
// ⚠ log {{{
let caller = "onload";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    BUS.on( N_ARRAY_ADD                   , (payload) => add   (                payload.text ), "N_ARRAY.add"   );
    BUS.on( N_ARRAY_UPDATE                , (payload) => update( payload.index, payload.text ), "N_ARRAY.update");
    BUS.on( N_ARRAY_DELETE_LAST_AUTO_SAVE ,              delete_LAST_AUTO_SAVE                                  );

    BUS.on( N_ARRAY_UPDATED               , N_FETCH.update_nArray_observers );
    BUS.on( N_FETCH_DOWNLOAD              , N_FETCH.load_saved_notes        );
    BUS.on( N_FETCH_REQUEST_UPLOAD        , N_FETCH.request_server_upload   );
};
//}}}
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
//}}}
/*_ is_last_note_index {{{*/
let is_last_note_index = function(index)
{
    return (        index >= 0        )
        && (nArray.length >  0        )
        && (nArray.length == (index-1))
    ;
};
//}}}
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
//}}}
//}}}
// 🟤 SET-GET nArray {{{
let set_nArray               = function(data) { nArray               = data; };
let get_nArray_length        = function()     { return nArray       .length; };
/*● get_nArray_buffer {{{*/
let get_nArray_buffer = function()
{
    let buffer = "";
    let index  =  1;
    nArray
        .forEach((note) => buffer += ""
                 + (note.checked ? "🟢":"🔵")           +" "
                 +              "Note "+" #"+ String(index++).padStart(3) +" "
                 + MODEL.formatDate( note.timestamp )   +" "
                 + NOTE_H_SEP                           +"\n"
                 + note.text                            +"\n\n"
                );

    return buffer.trim();
};
//}}}
/*● get_nArray_body {{{*/
let get_nArray_body = function(notes_storage_key)
{
    let body = JSON.stringify( { notes_storage_key , nArray } );

if(tag_this) log( JSON.parse( body ) );
    return body;
};
//}}}
//}}}
// 🟤 SET-GET nArray_trashed {{{
/*_ get_nArray_trashed_buffer {{{*/
//{{{
const TRASHED_NOTE_HEADER = "TRASHED NOTE";

//}}}
let get_nArray_trashed_buffer = function()
{
    let buffer = "";
    let index  =  1;
    nArray_trashed
        .forEach(  (note) => buffer += ""
                 + (note.checked ? "🟢":"🔵")           +" "
                 + TRASHED_NOTE_HEADER +" #"+ String(index++).padStart(3) +" "
                 + MODEL.formatDate( note.timestamp )   +" "
                 + NOTE_H_SEP                           +"\n"
                 + note.text                            +"\n\n"
                );

    return buffer.trim();
};
//}}}
/*_ get_nArray_trashed_length {{{*/
let get_nArray_trashed_length = function()
{
    return nArray_trashed.length;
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
//}}}
/*_ set_checked {{{*/
let set_checked = function(index,state)
{
    if(         index <  0            ) return;
    else if(    index >= nArray.length) return;
    else nArray[index].checked = state;
};
//}}}
//}}}
// 🟡 CRUD ● DELETE ● ADD ● UPDATE {{{
/*_ add {{{*/
let add = function(text)
{
    nArray.push({ text, timestamp: Date.now() });
// ⚠ log {{{
let caller = "add";
if(tag_this) log(MODULE+caller+"%c #"+ nArray.length, LBB, lbB);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    BUS.emit(N_ARRAY_UPDATED, nArray);
    return nArray.length - 1;
};
//}}}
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
    BUS.emit(N_ARRAY_UPDATED, nArray);

// ⚠ log {{{
let caller = "update";
if(tag_this) log(MODULE+caller+"%c #"+ (index+1), LBB, lbB);
if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
//}}}
    return index;
};
//}}}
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
//}}}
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
//}}}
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

    BUS.emit(N_ARRAY_UPDATED, nArray);
};
//}}}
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
//}}}
//}}}
// ⚠ PUBLIC {{{
return { name: "N_ARRAY"
    ,           NOTE_H_SEP
    // *LOAD*         ● onload {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    ,    onload
    //│ CNTRL.onload
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // SET nArray {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , set_nArray
    //│ N_ARRAY  load_server_notes
    //│ N_ARRAY  load_device_notes
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , add
    //│ VIEW     onclick_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , update
    //│ VIEW     onclick_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , import_note
    //│ N_ARRAY  note_2_onclick_import
    //│ N_ARRAY  note_2_onclick_import
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // GET nArray {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_body
    //│ N_FETCH  upload_notes_to_server
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray      : () => nArray
    , get_NOTES_count : () => nArray.length - (is_last_note_AUTO_SAVE() ? 1: 0)
    //│ TODO
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_buffer
    //│ N_ARRAY  note_3_onclick_export
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_length
    //│ N_FETCH  upload_notes_to_server
    //│ N_ARRAY   load_device_notes
    //│ N_ARRAY   load_server_notes
    //│ VIEW      onclick_SAVE
    //│ N_ARRAY   note_2_onclick_import
    //│ N_ARRAY   note_3_onclick_export
    //│ N_ARRAY   note_6_onclick_delete
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // GET nArray_trashed {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_trashed()     { return nArray_trashed; }
    //│ N_ARRAY  DELETE_nArray_trashed_imported_note
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_trashed_buffer
    //│ N_ARRAY  note_7_onclick_purge
    //│ N_ARRAY  update_notes_trashed_BUTTO
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_nArray_trashed_length
    //│ N_ARRAY  prompt_purge_deleted_notes_BUTTON
    //│ N_ARRAY  note_7_onclick_purge
    //│ N_ARRAY  update_notes_trashed_BUTTON
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // SET checked {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , set_checked
    //│ N_ARRAY  note_4_onclick_check
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // GET checked {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , get_checked
    //│ N_ARRAY  note_4_onclick_check
    //│ N_ARRAY  note_5_onclick_edit_text_index
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // DELETE {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , delete_LAST_AUTO_SAVE
    //│ VIEW     onclick_SAVE
    //│ N_ARRAY  delete_LAST_AUTO_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , DELETE_nArray_index
    //│ N_ARRAY  note_6_onclick_delete
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , DELETE_nArray_trashed_index
    //│ N_ARRAY  note_7_onclick_purge
    //│ N_ARRAY  DELETE_nArray_trashed_imported_note
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    // *AUTO_SAVE*    ● last    ● index {{{
    //┌────────────────────────────────────────────────────────────────────────┐
    , is_last_note_AUTO_SAVE
    //│ js_VIEW     standout_note_at_index
    //│ js_VIEW     save_note_auto
    //│ js_VIEW     save_note_auto
    //│ js_VIEW     get_input_auto_insert_prefix
    //│ N_ARRAY       note_2_onclick_import
    //│ N_ARRAY       note_4_onclick_check
    //│ N_ARRAY       note_6_onclick_delete
    //│ N_ARRAY       delete_LAST_AUTO_SAVE
    //└────────────────────────────────────────────────────────────────────────┘
    //┌────────────────────────────────────────────────────────────────────────┐
    , is_last_note_index
    //│ N_ARRAY  note_4_onclick_check
    //└────────────────────────────────────────────────────────────────────────┘
    //}}}
    , TRASHED_NOTE_HEADER
};
//}}}
})();
// ⚠  EXPORT {{{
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
// ⚠ INTERN BUS EVENTS {{{
const {      N_FETCH_STATUS
      ,      N_FETCH_NOTES_LOADED
      } = BUS.EVENTS;
//}}}
// const {{{
const NOTES_LOADED_FROM_SERVER = "✅ from server";
const NOTES_LOADED_FROM_DEVICE = "❌ missing on server!";
const NOTES_LOADED_NONE        = "⚫ nothing yet for this file";
//}}}
//┌────────────────────────────────────────────────────────────────────────────┐
//│ NOTES DOWNLOAD
//└────────────────────────────────────────────────────────────────────────────┘
/*● load_saved_notes {{{*/
let load_saved_notes = function()
{
    // ⚠ log {{{
    let caller = "load_saved_notes";
    let notes_storage_key = get_notes_storage_key();
    if(tag_this) log(MODULE+caller+" "+ notes_storage_key, LBB);
    if(tag_this) js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯
    //}}}
    let promise = fetch("/fetch_notes?notes_storage_key="+notes_storage_key)
        .then (( res  ) => res.json())
        .then (( data ) => load_server_notes(data))
        .catch(( err  ) => {
            //┌────────────────────────────────────────────────────────────────┐
            //│ FALLBACK TO CLIENT-SIDE localStorage
            //└────────────────────────────────────────────────────────────────┘
if(tag_this) log("Could not retrieve notes from server:\n", err);
            load_device_notes();
        });
// ⚠ log {{{
if(log_this) log("promise:", promise);
//}}}
    return promise;
};
//}}}
/*_ load_server_notes {{{*/
let load_server_notes = function(data)
{
// ⚠ log {{{
let caller = "load_server_notes ";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ FETCH SERVER-SIDE NOTES ARRAY
    //└────────────────────────────────────────────────────────────────────────┘
    if(Array.isArray(data) && data.length)
    {
if(tag_this) log("\t%c"+(data.length)+" notes loaded from server", LBB);

        // NOTES_LOADED_FROM_SERVER
        load_saved_notes_data(  data
                              , data.length
                              ? NOTES_LOADED_FROM_SERVER
                              : NOTES_LOADED_NONE);

        // NOTES BACKUP ON DEVICE ● OFFLINE NOTES ACCESS
        let notes_count = data.length;
        if( notes_count )
            notes_loaded_from   = NOTES_LOADED_FROM_SERVER;
        // BACKUP SERVER-SIDE NOTES INTO localStorage
        if( N_ARRAY.get_NOTES_count() )
            localStorage.setItem(   get_notes_storage_key(), JSON.stringify(N_ARRAY.get_nArray()));
        else
            localStorage.removeItem(get_notes_storage_key());
    }
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ FALLBACK TO CLIENT-SIDE localStorage
    //└────────────────────────────────────────────────────────────────────────┘
    else {
        throw new Error("load_server_notes: server response was not an Note array");
    }
};
//}}}
/*_ load_device_notes {{{*/
let load_device_notes = function()
{
// ⚠ log {{{
let caller = "load_device_notes";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ FETCH DEVICE NOTES ARRAY
    //└────────────────────────────────────────────────────────────────────────┘
    let notes_storage_key = get_notes_storage_key();
    let data = [];
    try {
        data = JSON.parse(localStorage.getItem( notes_storage_key ) || "[]");
        N_ARRAY.set_nArray( data );
    }
    catch( ex ) {
        console.warn("load_device_notes("+notes_storage_key+")", ex);
    }

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ Found some on device ● while none were fetched from server             │
    //└────────────────────────────────────────────────────────────────────────┘
    let notes_count = data.length;
    notes_loaded_from
        = notes_count
        ? NOTES_LOADED_FROM_DEVICE
        : NOTES_LOADED_NONE;

    // NOTES_LOADED_FROM_DEVICE
    load_saved_notes_data(  data
                          , data.length
                          ? NOTES_LOADED_FROM_DEVICE
                          : NOTES_LOADED_NONE);
};
//}}}
/*_ load_saved_notes_data {{{*/
//{{{
let notes_loaded_from;

//}}}
let load_saved_notes_data = function(data, loaded_from)
{
// ⚠ log {{{
let caller = "load_saved_notes_data";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    notes_loaded_from = loaded_from;

    N_ARRAY.set_nArray( data );

    update_nArray_observers( data );

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RESTORE PREVIOUS SESSION INPUT CONTENT:
    //│ note_input_TA may contain one of the saved note .. resume editing
    //└────────────────────────────────────────────────────────────────┘
    VINPUT.input_load();
};
/*}}}*/
/*_ update_nArray_observers {{{*/
let update_nArray_observers = function(data)
{
// ⚠ log {{{
let caller = "update_nArray_observers ";
if(tag_this) log(MODULE+caller +" (data "+ (typeof data[0]) +"): "
                 +((typeof data[0] == "object") ? Object.keys(data[0])
                   :                                          data[0]), LBB);
//(tag_this && data[0]) log("\t%c Note #1:", LBB, data[0]);
//}}}

    // UPDATE LISTENERS
    let page_fileName = js_store.get_page_fileName() ;

    let payload
        = { nArray           : data
          , notes_loaded_from
          , page_fileName
          , standout_index   : -1
          , _caller          : caller
        };

    BUS.emit(N_FETCH_NOTES_LOADED, payload);
  //VIEW.layout_notes(N_ARRAY.get_nArray(), index, caller+": "+ notes_loaded_from);
};
/*}}}*/
//┌────────────────────────────────────────────────────────────────────────────┐
//│ NOTES UPLOAD
//└────────────────────────────────────────────────────────────────────────────┘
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
      //note_save_BUTTON.classList.remove("notes_uploaded");    // green ➔ red  border
      //VIEW.show_status(                  UPLOAD_PENDING );
        BUS.emit(N_FETCH_STATUS, { status: UPLOAD_PENDING, notes_uploaded: false });

        upload_notes_to_server( upload_reason );
    }
    //}}}
    // STATUS ● UPDATE IN SYNC .. f( !upload_reason ) {{{
    else {
      //note_save_BUTTON.classList.add   ("notes_uploaded");    // red ➔ green  border
      //VIEW.show_status(                  UPLOAD_IN_SYNC );
        BUS.emit(N_FETCH_STATUS, { status: UPLOAD_IN_SYNC, notes_uploaded:  true });

        //**TODO** [HANDLE SHOWING SYNC FAILURE]

        //┌───────────────────────────────────────────────────────────────────────────┐
        //│ SYNCHRONIZED UPLOAD ● (first call will start the async update loop)
        //└───────────────────────────────────────────────────────────────────────────┘
        upload_notes_to_server();
    }
    //}}}
    // UPDATE LOCAL STORAGE  ● EVEN FOR AUTO_SAVE_NOTE {{{
    if( N_ARRAY.get_NOTES_count() )
        localStorage.setItem   (get_notes_storage_key(), JSON.stringify( N_ARRAY.get_nArray() ));
    else
        localStorage.removeItem(get_notes_storage_key());

    //}}}
};
//}}}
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
                 +" ● notes x"+ N_ARRAY.get_NOTES_count() +"\n"
                 +" ● "+ change_time);

//}}}
    //┌────────────────────────────────────────────────────────────────────────┐
    //│ SEND *nArray* TO THE **SERVER**
    //└────────────────────────────────────────────────────────────────────────┘
    let body
        = N_ARRAY.get_nArray_body( get_notes_storage_key() );
    let promise
        = fetch("/upload_notes"
          , {   method  :   "POST"
              , headers : { "Content-Type": "application/json; charset=utf-8" }
              , body })
    .then ((response) =>    response.json() )
    .then ((    data) => {
        if(tag_this) log("Notes upload status:", data);
//js_log.trace(); // 🟤🔴🟠🟡🟢🔵🟣⚫⚪️◯

        request_server_upload(          undefined);
    })
    .catch((err) => { /* eslint-disable-line no-unused-vars */
        /*console.error("Notes upload failed:",  err);*/
    })
    ;

if(log_this) log("...UPLOADED: ["+ new Date( Date.now() ) +"]");
    return promise;
};
//}}}

/*● get_notes_storage_key {{{*/
let get_notes_storage_key = function()
{
    return "notes__"+ js_store.get_page_storage_key();
};
//}}}
// ⚠ PUBLIC {{{
    return { name: "N_FETCH"
        , request_server_upload
        //┌────────────────────────────────────────────────────────────────────┐
        ,   load_saved_notes
        ,   update_nArray_observers
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    upload_notes_to_server
        //│ ● N_ARRAY     note_2_onclick_import
        //│ ● N_ARRAY     note_4_onclick_check
        //│ ● N_ARRAY     note_6_onclick_delete
        //│ ● N_ARRAY     request_server_upload
        //└────────────────────────────────────────────────────────────────────┘
        //┌────────────────────────────────────────────────────────────────────┐
        ,    get_notes_loaded_from: () => notes_loaded_from
        //│ ● js_VIEW     update_summary
        //└────────────────────────────────────────────────────────────────────┘

        ,    get upload_pending_reason()       { return   upload_pending_reason; }
        ,    set upload_pending_reason(reason) { upload_pending_reason = reason; }
    };
//}}}
})();
// ⚠  EXPORT {{{
export { N_FETCH }; /* eslint-disable-line no-unused-expressions, semi, no-extra-semi */
window . N_FETCH = N_FETCH; // exposed to inline onclick handlers
//}}}
//}}}
