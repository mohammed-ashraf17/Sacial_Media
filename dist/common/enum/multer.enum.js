"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store_Enum = exports.Multer_Enum = void 0;
exports.Multer_Enum = {
    image: ["image/jpeg", "image/jpg", "image/png", "image/gif"],
    video: ["video/mp4", "video/mpeg", "video/ogg"],
    pdf: ["application/pdf", "application/msword", "application/vnd.ms-powerpoint"]
};
var Store_Enum;
(function (Store_Enum) {
    Store_Enum["disk"] = "disk";
    Store_Enum["memory"] = "memory";
})(Store_Enum || (exports.Store_Enum = Store_Enum = {}));
