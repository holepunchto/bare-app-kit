#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>
#import <objc/runtime.h>

#import "bridging.h"

// The owner of the types declared on a pasteboard. AppKit does not keep it, so
// the pasteboard does until types are next declared on it.
static char bare_app_kit__pasteboard_owner;

@interface BarePasteboardOwner : NSObject <NSPasteboardTypeOwner> {
@public
  js_env_t *env;
  js_ref_t *owner;
}

@end

@implementation BarePasteboardOwner

- (void)dealloc {
  int err;

  err = js_delete_reference(env, owner);
  assert(err == 0);

  [super dealloc];
}

- (void)pasteboard:(NSPasteboard *)sender provideDataForType:(NSPasteboardType)type {
  bare_app_kit__emit_with(env, owner, "provideDataForType", 1, ^(js_value_t *argv[]) {
    argv[0] = bare_app_kit__from_string(env, type);
  });
}

- (void)pasteboardChangedOwner:(NSPasteboard *)sender {
  bare_app_kit__emit_with(env, owner, "changedOwner", 0, ^(js_value_t *argv[]) {
                                                      });
}

@end

static js_value_t *
bare_app_kit_pasteboard_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    result = bare_app_kit__from_string(env, pasteboard.name);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_change_count(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    err = js_create_int32(env, pasteboard.changeCount, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_types(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    result = bare_app_kit__from_strings(env, pasteboard.types);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_general(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSPasteboard generalPasteboard]);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_with_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  NSString *name;
  if (!bare_app_kit__read_string(env, argv[0], "name", &name)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSPasteboard pasteboardWithName:name]);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_with_unique_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSPasteboard pasteboardWithUniqueName]);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_clear_contents(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    err = js_create_int32(env, (int32_t) [pasteboard clearContents], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_set_string(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *string;
  if (!bare_app_kit__read_string(env, argv[1], "string", &string)) return NULL;

  NSString *type;
  if (!bare_app_kit__read_string(env, argv[2], "type", &type)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    err = js_get_boolean(env, [pasteboard setString:string forType:type], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_string_for_type(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *type;
  if (!bare_app_kit__read_string(env, argv[1], "type", &type)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    result = bare_app_kit__from_string(env, [pasteboard stringForType:type]);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_set_data(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSData *data;
  if (!bare_app_kit__read_nullable_data(env, argv[1], "data", &data)) return NULL;

  NSString *type;
  if (!bare_app_kit__read_string(env, argv[2], "type", &type)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    err = js_get_boolean(env, [pasteboard setData:data forType:type], &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_data_for_type(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *type;
  if (!bare_app_kit__read_string(env, argv[1], "type", &type)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    result = bare_app_kit__from_data(env, [pasteboard dataForType:type]);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_available_type_from(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSArray<NSString *> *types;
  if (!bare_app_kit__read_strings(env, argv[1], "types", &types)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    result = bare_app_kit__from_string(env, [pasteboard availableTypeFromArray:types]);
  }

  return result;
}

static js_value_t *
bare_app_kit_pasteboard_declare_types(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSArray<NSString *> *types;
  if (!bare_app_kit__read_strings(env, argv[1], "types", &types)) return NULL;

  js_value_type_t type;
  err = js_typeof(env, argv[2], &type);
  assert(err == 0);

  BarePasteboardOwner *owner = nil;

  if (type != js_null) {
    owner = [[[BarePasteboardOwner alloc] init] autorelease];

    owner->env = env;

    err = js_create_reference(env, argv[2], 1, &owner->owner);
    assert(err == 0);
  }

  js_value_t *result;

  @autoreleasepool {
    NSPasteboard *pasteboard = (__bridge NSPasteboard *) handle;

    objc_setAssociatedObject(pasteboard, &bare_app_kit__pasteboard_owner, owner, OBJC_ASSOCIATION_RETAIN);

    err = js_create_int32(env, (int32_t) [pasteboard declareTypes:types owner:owner], &result);
    assert(err == 0);
  }

  return result;
}
