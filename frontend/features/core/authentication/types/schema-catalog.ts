import type { SchemaModule } from '@/features/core/module-management/types/schema-types'

export const authSchemaModule: SchemaModule = {
  "id": "auth",
  "label": "Access & organization",
  "description": "Users, roles, permissions, and tenant structure",
  "entities": [
    {
      "id": "organizationRoleAssignment",
      "name": "OrganizationRoleAssignment",
      "label": "Organization Role Assignment",
      "source": "member-role",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "organizationId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Role",
            "targetField": "organizationId"
          }
        },
        {
          "name": "organizationMemberId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "OrganizationMember",
            "targetField": "id"
          }
        },
        {
          "name": "roleId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Role",
            "targetField": "id"
          }
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        }
      ]
    },
    {
      "id": "companyRoleAssignment",
      "name": "CompanyRoleAssignment",
      "label": "Company Role Assignment",
      "source": "member-role",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "organizationId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Role",
            "targetField": "organizationId"
          }
        },
        {
          "name": "companyMemberId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "CompanyMember",
            "targetField": "id"
          }
        },
        {
          "name": "roleId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Role",
            "targetField": "id"
          }
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        }
      ]
    },
    {
      "id": "organizationMember",
      "name": "OrganizationMember",
      "label": "Organization Member",
      "source": "organization-member",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "organizationId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Organization",
            "targetField": "id"
          }
        },
        {
          "name": "userId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "UserProfile",
            "targetField": "id"
          }
        },
        {
          "name": "status",
          "type": "enum",
          "enumName": "MembershipStatus",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "updatedAt",
          "type": "datetime",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": true
        }
      ]
    },
    {
      "id": "companyMember",
      "name": "CompanyMember",
      "label": "Company Member",
      "source": "organization-member",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "organizationId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "OrganizationMember",
            "targetField": "organizationId"
          }
        },
        {
          "name": "companyId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Company",
            "targetField": "id"
          }
        },
        {
          "name": "organizationMemberId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "OrganizationMember",
            "targetField": "id"
          }
        },
        {
          "name": "status",
          "type": "enum",
          "enumName": "MembershipStatus",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        }
      ]
    },
    {
      "id": "organization",
      "name": "Organization",
      "label": "Organization",
      "source": "organization",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "name",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "slug",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "status",
          "type": "enum",
          "enumName": "OrganizationStatus",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "updatedAt",
          "type": "datetime",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": true
        }
      ]
    },
    {
      "id": "permission",
      "name": "Permission",
      "label": "Permission",
      "source": "permission",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "code",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "module",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "description",
          "type": "string",
          "optional": true,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        }
      ]
    },
    {
      "id": "rolePermission",
      "name": "RolePermission",
      "label": "Role Permission",
      "source": "role-permission",
      "fields": [
        {
          "name": "roleId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Role",
            "targetField": "id"
          }
        },
        {
          "name": "permissionId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Permission",
            "targetField": "id"
          }
        }
      ]
    },
    {
      "id": "role",
      "name": "Role",
      "label": "Role",
      "source": "role",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": true,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "organizationId",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false,
          "relation": {
            "targetModel": "Organization",
            "targetField": "id"
          }
        },
        {
          "name": "name",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "scope",
          "type": "enum",
          "enumName": "AccessScope",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "updatedAt",
          "type": "datetime",
          "optional": false,
          "default": false,
          "isId": false,
          "isUpdatedAt": true
        }
      ]
    },
    {
      "id": "userProfile",
      "name": "UserProfile",
      "label": "User Profile",
      "source": "user-profile",
      "fields": [
        {
          "name": "id",
          "type": "string",
          "optional": false,
          "default": false,
          "isId": true,
          "isUpdatedAt": false
        },
        {
          "name": "displayName",
          "type": "string",
          "optional": true,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "avatarPath",
          "type": "string",
          "optional": true,
          "default": false,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "createdAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": false
        },
        {
          "name": "updatedAt",
          "type": "datetime",
          "optional": false,
          "default": true,
          "isId": false,
          "isUpdatedAt": true
        }
      ]
    }
  ]
}
