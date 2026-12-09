"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpinalTwinAdminRole = void 0;
const spinal_env_viewer_graph_service_1 = require("spinal-env-viewer-graph-service");
const constant_1 = require("../constant");
const spinalTwinAdminGraph_service_1 = require("./spinalTwinAdminGraph.service");
let spinalTwinGraph = new spinalTwinAdminGraph_service_1.SpinalTwinAdminGraph();
/**
 *
 * @export
 * @class SpinalTwinAdminRole
 */
class SpinalTwinAdminRole {
    /**
     * @param {SpinalTwinRole|string} spinalTwinRole
     * @returns {Promise<string>}
     * @memberof SpinalTwinAdminRole
     */
    async createRole(spinalTwinRole) {
        if (typeof spinalTwinRole === 'string')
            spinalTwinRole = { name: spinalTwinRole };
        const roleId = spinal_env_viewer_graph_service_1.SpinalGraphService.createNode(spinalTwinRole, undefined);
        let context = await spinalTwinGraph.getContext(constant_1.ROLE_LIST);
        const result = spinal_env_viewer_graph_service_1.SpinalGraphService.addChildInContext(context.info.id.get(), roleId, context.info.id.get(), constant_1.SPINALTWIN_ADMIN_SERVICE_ROLE_RELATION_NAME, constant_1.SPINALTWIN_ADMIN_SERVICE_APP_RELATION_TYPE_PTR_LST)
            .then(async (res) => {
            return res;
        })
            .catch((e) => {
            console.error(e);
            return Promise.reject(Error(constant_1.CANNOT_CREATE_INTERNAL_ERROR));
        });
        return result;
    }
    /**
     * @param {string} roleId
     * @returns {void}
     * @memberof SpinalTwinAdminRole
     */
    getRoleNode(roleId) {
        const realNode = spinal_env_viewer_graph_service_1.SpinalGraphService.getRealNode(roleId);
        if (realNode) {
            return realNode.contextIds._attribute_names.find((id) => {
                const node = spinal_env_viewer_graph_service_1.SpinalGraphService.getRealNode(id);
                if (!node)
                    return false;
                return node.getType().get();
            });
        }
    }
    /**
     * @param {string} roleId
     * @returns {void}
     * @memberof SpinalTwinAdminRole
     */
    async getAllRole() {
        let context = await spinalTwinGraph.getContext('RoleList');
        return spinal_env_viewer_graph_service_1.SpinalGraphService.getChildrenInContext(context.info.id.get(), context.info.id.get()).then((node) => {
            return node;
        });
    }
    /**
     * @param {string} roleId
     * @returns {void}
     * @memberof SpinalTwinAdminRole
     */
    getRole(roleId) {
        return spinal_env_viewer_graph_service_1.SpinalGraphService.findNode(roleId).then((node) => {
            return node;
        });
    }
    /**
     * @param {SpinalTwinRole} spinalTwinRole
     * @param {string} roleId
     * @returns {void}
     * @memberof SpinalTwinAdminRole
     */
    updateRole(spinalTwinRole, roleId) {
        if (typeof roleId === 'undefined' ||
            typeof spinalTwinRole === 'undefined') {
            return;
        }
        const node = spinal_env_viewer_graph_service_1.SpinalGraphService.getRealNode(roleId);
        if (node) {
            node.info.name.set(spinalTwinRole);
        }
        return node;
    }
    /**
     * @param {string} roleId
     * @returns {void}
     * @memberof SpinalTwinAdminRole
     */
    deleteRole(roleId) { }
}
exports.SpinalTwinAdminRole = SpinalTwinAdminRole;
//# sourceMappingURL=spinalTwinAdminRole.service.js.map