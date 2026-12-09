#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_running_application_process_identifier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSRunningApplication *object = (__bridge NSRunningApplication *) handle;

    err = js_create_int64(env, object.processIdentifier, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_running_application_bundle_identifier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSRunningApplication *object = (__bridge NSRunningApplication *) handle;

    result = bare_app_kit__from_string(env, object.bundleIdentifier);
  }

  return result;
}

static js_value_t *
bare_app_kit_running_application_localized_name(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSRunningApplication *object = (__bridge NSRunningApplication *) handle;

    result = bare_app_kit__from_string(env, object.localizedName);
  }

  return result;
}

static js_value_t *
bare_app_kit_running_application_bundle_url(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSRunningApplication *object = (__bridge NSRunningApplication *) handle;

    result = bare_app_kit__from_url(env, object.bundleURL);
  }

  return result;
}

static js_value_t *
bare_app_kit_running_application_terminated(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;
  err = js_get_boolean(env, ((NSRunningApplication *) handle).terminated, &result);
  assert(err == 0);

  return result;
}

static js_value_t *
bare_app_kit_running_application_active(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;
  err = js_get_boolean(env, ((NSRunningApplication *) handle).active, &result);
  assert(err == 0);

  return result;
}

static js_value_t *
bare_app_kit_running_application_terminate(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSRunningApplication class], &handle) < 0) return NULL;

  js_value_t *result;
  err = js_get_boolean(env, [(NSRunningApplication *) handle terminate], &result);
  assert(err == 0);

  return result;
}
