var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
let User = class User {
    name;
    email;
    username;
    password;
    phoneNumber;
    profilePicture;
    role;
};
__decorate([
    Prop({
        required: [true, 'Name is required'],
        trim: true,
    }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    Prop({
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
    }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    Prop({
        required: [true, 'Username is required'],
        unique: true,
        trim: true,
    }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    Prop({
        required: [true, 'Password is required'],
    }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    Prop({
        required: [true, 'Phone number is required'],
        trim: true,
    }),
    __metadata("design:type", String)
], User.prototype, "phoneNumber", void 0);
__decorate([
    Prop({
        default: 'default-profile.png',
        trim: true,
    }),
    __metadata("design:type", String)
], User.prototype, "profilePicture", void 0);
__decorate([
    Prop({
        default: 'user',
        trim: true,
    }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
User = __decorate([
    Schema({ timestamps: true })
], User);
export { User };
export const UserSchema = SchemaFactory.createForClass(User);
//# sourceMappingURL=user.entity.js.map