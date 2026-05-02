"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const multer_enum_1 = require("../enum/multer.enum");
const node_os_1 = require("node:os");
const global_error_handler_1 = require("../utils/global-error/global-error-handler");
const multerCloud = ({ store_type = multer_enum_1.Store_Enum.memory, custom_typs = multer_enum_1.Multer_Enum.image, maxFileSize = 5 * 1024 * 1024 } = {}) => {
    const storage = store_type === multer_enum_1.Store_Enum.memory ? multer_1.default.memoryStorage() : multer_1.default.diskStorage({
        destination: (0, node_os_1.tmpdir)(),
        filename: function (req, file, cb) {
            const uniqueName = Math.random().toString(36).substring(2, 10);
            cb(null, uniqueName + "_" + file.originalname);
        }
    });
    function fileFilter(req, file, cb) {
        if (!custom_typs.includes(file.mimetype)) {
            cb(new global_error_handler_1.AppError('I don\'t have a clue!'));
        }
        cb(null, true);
    }
    const upload = (0, multer_1.default)({ storage, fileFilter, limits: { fieldSize: maxFileSize } });
    return upload;
};
exports.default = multerCloud;
