#!/usr/bin/env node
/**
 * Test user creation and management script
 * Creates or updates test users for development purposes
 */
interface CreateUserOptions {
    email: string;
    username: string;
    password: string;
    role?: string;
    verified?: boolean;
}
declare class UserManager {
    createOrUpdateUser(options: CreateUserOptions): Promise<void>;
    private updateExistingUser;
    private createNewUser;
    private testLogin;
    createTestUsers(): Promise<void>;
}
export { UserManager };
//# sourceMappingURL=create-test-users.d.ts.map