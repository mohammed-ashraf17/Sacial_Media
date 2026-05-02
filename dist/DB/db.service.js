"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findById = exports.find = exports.create = void 0;
const create = ({ model, data }) => {
    return model.create(data);
};
exports.create = create;
const find = ({ model, data }) => {
    return model.find(data);
};
exports.find = find;
const findById = ({ model, data }) => {
    return model.findById(data);
};
exports.findById = findById;
