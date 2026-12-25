    //┌─────────────┬─────────┬─────────┬──────────────────────────────────────────┐
    //│ js_NOTES.js │ N_ARRAY │ N_FETCH │                    ● _TAG (261225:16h:45)
//└─────────────┴─────────┴─────────┴──────────────────────────────────────────┘
// ⚠ IMPORT {{{

/* exported N_ARRAY     */
/* exported N_FETCH     */
/* globals  BUS         */
/* globals  js_log      */
/* globals  js_store    */
import {    BUS         } from "./js_BUS.js"
import {    js_log      } from "./js_log.js"
import {    js_store    } from "./js_store.js"

//}}}
// 🔴 N_ARRAY {{{
/* eslint-disable dot-notation */
/* eslint-disable quotes */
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
js_log.register({ module_name: "N_ARRAY"
                , module_num : 4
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

let LBB = lbB+lf7+"; background-color: #000; border: 3px inset #A50;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {       N_ARRAY_ADD
    ,         CNTRL_UPDATE_TRASH
    ,         N_ARRAY_DELETE_NOTE
    ,         N_ARRAY_EMPTY_TRASH
    ,         N_ARRAY_EXPORT_BUFFER
    ,         N_ARRAY_IMPORT_BUFFER
    ,         N_ARRAY_UPDATE
    ,         N_ARRAY_UPDATED
    ,         N_FETCH_DOWNLOAD
    ,         N_FETCH_REQUEST_UPLOAD
    ,         VIEW_EXPORT_REPORT
    ,         VIEW_INIT_INPUT_PLACEHOLDER
} = BUS.EVENTS;
//}}}
// ⚠ INTERN BUS STRINGS {{{
const {       TRASHED_NOTE_HEADER
      ,       PLACEHOLDER_EXPORT_REPORT
} = BUS.STRINGS;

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
//  onload {{{

let get_N_ARRAY_EVENT_HANDLER_PAYLOAD_MODULE = function()
{
    return { /*BUS.on*/ [N_ARRAY_ADD           ]: { handler: N_ARRAY.add                    , payload: ["text"          ] , module: "N_ARRAY" }
        ,    /*BUS.on*/ [N_ARRAY_DELETE_NOTE   ]: { handler: N_ARRAY.delete_nArray_at_index , payload: ["index"         ] , module: "N_ARRAY" }
        ,    /*BUS.on*/ [N_ARRAY_EMPTY_TRASH   ]: { handler: N_ARRAY.delete_nArray_trashed  , payload: [                ] , module: "N_ARRAY" }
        ,    /*BUS.on*/ [N_ARRAY_IMPORT_BUFFER ]: { handler: N_ARRAY.import_buffer          , payload: ["buffer"        ] , module: "N_ARRAY" }
        ,    /*BUS.on*/ [N_ARRAY_UPDATE        ]: { handler: N_ARRAY.update                 , payload: ["index", "text" ] , module: "N_ARRAY" }
        ,    /*BUS.on*/ [N_ARRAY_EXPORT_BUFFER ]: { handler: N_ARRAY.export_buffer          , payload: [                ] , module: "N_ARRAY" }
    };
};

let get_N_FETCH_EVENT_HANDLER_PAYLOAD_MODULE = function()
{
    return { /*BUS.on*/ [N_ARRAY_UPDATED       ]: { handler: N_FETCH.update_nArray_observers, payload: ["nArray"        ] , module: "N_FETCH" }
        ,    /*BUS.on*/ [N_FETCH_DOWNLOAD      ]: { handler: N_FETCH.load_saved_notes       , payload: [                ] , module: "N_FETCH" }
        ,    /*BUS.on*/ [N_FETCH_REQUEST_UPLOAD]: { handler: N_FETCH.request_server_upload  , payload: ["reason"        ] , module: "N_FETCH" }
    };
};
let onload = function()
{
// ⚠ log {{{
let caller = "onload";
if(tag_this || BUS.tag_this) log(MODULE+caller, LBB);
//}}}

    let b_h_p_m
        = {   ...get_N_ARRAY_EVENT_HANDLER_PAYLOAD_MODULE()
            , ...get_N_FETCH_EVENT_HANDLER_PAYLOAD_MODULE() };

    for(let e_type of Object.keys(b_h_p_m))
    {
        let {           handler, payload, module } = b_h_p_m[ e_type ];
        BUS.on( e_type, handler, payload, module );
    }
};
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
                 + formatDate( note.timestamp )   +" "
                 + NOTE_H_SEP                           +"\n"
                 + note.text                            +"\n\n"
                );

    return buffer.trim();
};
//}}}
/*_ export_buffer {{{*/
let export_buffer = function(payload)
{
// ⚠ log {{{
let caller = "export_buffer("+JSON.stringify(payload)+")";
if(tag_this) log(MODULE+caller, LBB);
//}}}

    let buffer = get_nArray_buffer();
    navigator.clipboard.writeText( buffer );

if(tag_this) log("...emit VIEW_EXPORT_REPORT");
    let message = PLACEHOLDER_EXPORT_REPORT .  replace("{count}", get_nArray_length()+" ");
    BUS.emit(VIEW_EXPORT_REPORT, { message });
};
/*}}}*/
/*● get_nArray_body {{{*/
let get_nArray_body = function(notes_storage_key)
{
    let body = JSON.stringify( { notes_storage_key , nArray } );

if(tag_this) log( JSON.parse( body ) );
    return body;
};
//}}}
/*● import_buffer {{{*/
let import_buffer = function(payload)
{
// ⚠ log {{{
let caller = "import_buffer";
//( !BUS.assert_handler_payload_keys(caller, payload, ["buffer"]) ) return;
if(tag_this) log(MODULE+caller+" "+payload.buffer.length+" bytes", LBB);
//}}}
    // parse pasted lines {{{
    let lines = payload.buffer.split("\n");
    let text  = "";
    let imported_notes_count = 0;
    for(let i = 0; i < lines.length; ++i)
    {
        // 1/2 TRASHED_NOTE_HEADER ➔ FLUSH PREVIOUS {{{
        let line = lines[i];
        if( line.includes( TRASHED_NOTE_HEADER ) )
        {
            // 🔴 FLUSH PENDING RECOLLECTED_NOTE
            /**/text = text.trim();
            if( text ) {
                import_note( { text , timestamp: Date.now() } );
                imported_notes_count += 1;
            }
            // 🟠 SKIP "Node #..." LINE
            text = "";
        }
        //}}}
        // 2/2 NEXT LINE OF TEXT
        else {
            //┌────────────────────────────────────────────────────────────────────────────┐
            //│ FIRST LINE: Import should **auto-number** added notes
            //│ [ ] ...but not not those starting with a number marker
            //│       !match(/^\d+\s/)
            //└────────────────────────────────────────────────────────────────────────────┘
            if(!text && !line.match(/^\s*\d+\.\s+/))
            {
                text = (nArray.length + 1) +". ";
            }
            text    += line+"\n";
        }
    }
    // 🟡 FLUSH PENDING RECOLLECTED_NOTE
    /**/text = text.trim();
    if( text ) {
        import_note( { text , timestamp: Date.now() } );
        imported_notes_count += 1;
    }
    //}}}
    // N_FETCH_REQUEST_UPLOAD + layout_notes {{{
    if( imported_notes_count )
    {
        let reason = "Note (x"+ nArray.length +") " +" IMPORTED";
        BUS.emit(N_FETCH_REQUEST_UPLOAD , { reason });
        BUS.emit(CNTRL_UPDATE_TRASH     , { reason });
    }
    //}}}
};
/*}}}*/
//}}}
// 🟤 SET-GET nArray_trashed {{{
/*_ get_nArray_trashed_buffer {{{*/
let get_nArray_trashed_buffer = function()
{
    let buffer = "";
    let index  =  1;
    nArray_trashed
        .forEach(  (note) => buffer += ""
                 + (note.checked ? "🟢":"🔵")           +" "
                 + TRASHED_NOTE_HEADER +" #"+ String(index++).padStart(3) +" "
                 + formatDate( note.timestamp )   +" "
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
let add = function(payload)
{
// ⚠ log {{{
let caller = "add";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    let text = payload.text;
    nArray.push({ text, timestamp: Date.now() });
    BUS.emit(N_ARRAY_UPDATED, { nArray });
    return nArray.length - 1;
};
//}}}
/*_ update {{{*/
let update = function(payload)
{
// ⚠ log {{{
let caller = "update";
if(tag_this) log(MODULE+caller+"%c #"+      (payload.index+1), LBB, lbB);
//}}}

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ADD A NEW NOTE WHEN UPDATE-INDEX IS OUT OF RANGE
    //└────────────────────────────────────────────────────────────────────────┘
    let { index, text } = payload;

    if((nArray.length == 0) || (nArray.length <= index))
        return add({ text });

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ ● UPDATE TEXT
    //│ ● KEEP   CHECK
    //│ ● KEEP   TIMESTAMP
    //└────────────────────────────────────────────────────────────────────────┘
    nArray.splice(index, 1, { checked: nArray[index].checked
        ,                        text
        ,                   timestamp: nArray[index].timestamp
    });
    BUS.emit(N_ARRAY_UPDATED, { nArray });

    return index;
};
//}}}
/*_ delete_nArray_at_index {{{*/
let delete_nArray_at_index = function(payload)
{
// ⚠ log {{{
let caller = "delete_nArray_at_index";
//( !BUS.assert_handler_payload_keys(caller, payload, ["index"]) ) return;
if(tag_this) log(MODULE+caller, LBB);
//}}}
    if(   (payload.index <  0            )
       || (payload.index >= nArray.length))
        debugger;

    let  deleted_note = nArray.splice(payload.index, 1)[0];

    if( !deleted_note)
        debugger;

    // STORE DELETED NOTE INTO TRASH
    nArray_trashed.push( deleted_note );
};
//}}}
/*_ delete_nArray_trashed {{{*/
let delete_nArray_trashed = function()
{
// ⚠ log {{{
let caller = "delete_nArray_trashed";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    delete_nArray_trashed_at_index(-1);
};
//}}}
/*_ delete_nArray_trashed_at_index {{{*/
let delete_nArray_trashed_at_index = function(index)
{
// ⚠ log {{{
let caller = "delete_nArray_trashed_at_index";
if(tag_this) log(MODULE+caller+"%c #"+ index, LBB, lbB);
//}}}
    if(index < 0) {
        nArray_trashed = [];
        BUS.emit(CNTRL_UPDATE_TRASH, { reason: caller });
    }
    else {
        nArray_trashed.splice(index, 1);
    }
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
    delete_nArray_trashed_imported_note( imported_note );

    BUS.emit(N_ARRAY_UPDATED, { nArray });
};
//}}}
//}}}
// PRIVATE ● delete_nArray_trashed_imported_note {{{
/*_ delete_nArray_trashed_imported_note {{{*/
let delete_nArray_trashed_imported_note = function(imported_note)
{
// ⚠ log {{{
let caller = "delete_nArray_trashed_imported_note";
if(tag_this) log(MODULE+caller, LBB);
//}}}
    let imported_text
        = imported_note.text.trim();

    for(let index = 0; index < nArray_trashed.length; ++index)
    {
        if( nArray_trashed[index].text.includes( imported_text ))
        {
            delete_nArray_trashed_at_index( index );
            return;
        }
    }
};
//}}}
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
return { name: "N_ARRAY"
    ,           NOTE_H_SEP
    // LOAD
    ,    onload

    // SET nArray
    , add
    , delete_nArray_at_index
    , delete_nArray_trashed
    , import_buffer
    , import_note
    , set_nArray
    , update

    // GET nArray
    , get_nArray_body
    , get_nArray      : () => nArray
    , get_notes_count : () => nArray.length
    , get_nArray_buffer
    , get_nArray_length
    , export_buffer

    // GET nArray_trashed
    , get_nArray_trashed()     { return nArray_trashed; }
    , get_nArray_trashed_buffer
    , get_nArray_trashed_length

    // SET checked
    , set_checked

    // GET checked
    , get_checked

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
js_log.register({ module_name: "N_FETCH"
                , module_num : 5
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

let LBB = lbB+lf1+"; background-color: #210; border: 3px inset #A50;";
/* eslint-enable  no-unused-vars */
//}}}
//}}}
// ⚠ INTERN BUS EVENTS {{{
const {      N_FETCH_STATUS
      ,      N_FETCH_NOTES_LOADED
      ,      VINPUT_LOAD_AND_SYNC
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
        if( N_ARRAY.get_notes_count() )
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

    update_nArray_observers( { nArray: data } );

    //┌────────────────────────────────────────────────────────────────────────┐
    //│ RESTORE PREVIOUS SESSION INPUT CONTENT:
    //│ note_input_TA may contain one of the saved note .. resume editing
    //└────────────────────────────────────────────────────────────────┘
    BUS.emit(VINPUT_LOAD_AND_SYNC, { nArray: data });
};
/*}}}*/
/*_ update_nArray_observers {{{*/
let update_nArray_observers = function(payload)
{
// ⚠ log {{{
let caller = "update_nArray_observers";
//( !BUS.assert_handler_payload_keys(caller, payload, ["nArray"]) ) return;

if(tag_this) log(MODULE+caller +" (payload.nArray "+            (typeof payload.nArray[0]) +"): "
                 +((typeof payload.nArray[0] == "object") ? Object.keys(payload.nArray[0])
                   :                                                  payload.nArray[0]), LBB);
//}}}

    // UPDATE LISTENERS
    let page_fileName = js_store.get_page_fileName() ;

    payload
        = { nArray           : payload.nArray
          , notes_loaded_from
          , page_fileName
          , standout_index   : -1
          , _caller          : caller
        };

    BUS.emit(N_FETCH_NOTES_LOADED, payload);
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
let request_server_upload = function(payload)
{
    let { reason } = payload;
// ⚠ log {{{
let caller = "request_server_upload";
if(tag_this) log(MODULE+caller+"("+(reason || UPLOAD_IN_SYNC)+")", LBB);
//}}}
    // STATUS ● UPDATE PENDING .. f(  reason ) {{{
    let nArray = N_ARRAY.get_nArray();
    if( reason )
    {
      //note_save_BUTTON.classList.remove("notes_uploaded");    // green ➔ red  border
      //VIEW.show_status(                  UPLOAD_PENDING );
        BUS.emit(N_FETCH_STATUS, { status: UPLOAD_PENDING, notes_uploaded: false });

        upload_notes_to_server( reason );
    }
    //}}}
    // STATUS ● UPDATE IN SYNC .. f( !reason ) {{{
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
    // UPDATE LOCAL STORAGE {{{
    if( nArray.length )
        localStorage.setItem   (get_notes_storage_key(), JSON.stringify( nArray ));
    else
        localStorage.removeItem(get_notes_storage_key());

    //}}}
    // REPORT CURRENT STATE OF NOTES STORAGE CONTENT {{{
    update_nArray_observers({ nArray });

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
if(log_this) log( " ▲ "+ upload_pending_reason       +"\n"
                 +" ● notes x"+ N_ARRAY.get_notes_count() +"\n"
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

        request_server_upload( { reason: "" });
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
        ,   load_saved_notes
        ,   update_nArray_observers
        ,    upload_notes_to_server
        ,    get_notes_loaded_from: () => notes_loaded_from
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
