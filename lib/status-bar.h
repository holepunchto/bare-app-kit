#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_status_bar_system_status_bar(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSStatusBar systemStatusBar]);
  }

  return result;
}

static js_value_t *
bare_app_kit_status_bar_status_item_with_length(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double length;
  if (!bare_app_kit__read_double(env, argv[1], "length", &length)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSStatusBar *status_bar = (__bridge NSStatusBar *) handle;

    result = bare_foundation_bridge(env, registry, [status_bar statusItemWithLength:length]);
  }

  return result;
}

static js_value_t *
bare_app_kit_status_bar_remove_status_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *item;
  if (bare_foundation_read_type(env, registry, argv[1], "item", [NSStatusItem class], &item) < 0) return NULL;

  NSStatusBar *status_bar = (__bridge NSStatusBar *) handle;

  [status_bar removeStatusItem:(__bridge NSStatusItem *) item];

  return NULL;
}

static js_value_t *
bare_app_kit_status_bar_thickness(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSStatusBar *status_bar = (__bridge NSStatusBar *) handle;

  js_value_t *result;
  err = js_create_double(env, status_bar.thickness, &result);
  assert(err == 0);

  return result;
}
