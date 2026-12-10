#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

static js_value_t *
bare_app_kit_workspace_open_configuration_configuration(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [NSWorkspaceOpenConfiguration configuration]);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [[[NSWorkspaceOpenConfiguration alloc] init] autorelease]);
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_activates(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSWorkspaceOpenConfiguration class], &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWorkspaceOpenConfiguration *object = (__bridge NSWorkspaceOpenConfiguration *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, object.activates, &result);
      assert(err == 0);
    } else {
      bool value;
      if (!bare_app_kit__read_bool(env, argv[1], "activates", &value)) return NULL;

      object.activates = value;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_hides(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSWorkspaceOpenConfiguration class], &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWorkspaceOpenConfiguration *object = (__bridge NSWorkspaceOpenConfiguration *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, object.hides, &result);
      assert(err == 0);
    } else {
      bool value;
      if (!bare_app_kit__read_bool(env, argv[1], "hides", &value)) return NULL;

      object.hides = value;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_prompts_user_if_needed(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSWorkspaceOpenConfiguration class], &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWorkspaceOpenConfiguration *object = (__bridge NSWorkspaceOpenConfiguration *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, object.promptsUserIfNeeded, &result);
      assert(err == 0);
    } else {
      bool value;
      if (!bare_app_kit__read_bool(env, argv[1], "promptsUserIfNeeded", &value)) return NULL;

      object.promptsUserIfNeeded = value;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_adds_to_recent_items(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSWorkspaceOpenConfiguration class], &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWorkspaceOpenConfiguration *object = (__bridge NSWorkspaceOpenConfiguration *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, object.addsToRecentItems, &result);
      assert(err == 0);
    } else {
      bool value;
      if (!bare_app_kit__read_bool(env, argv[1], "addsToRecentItems", &value)) return NULL;

      object.addsToRecentItems = value;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_creates_new_application_instance(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSWorkspaceOpenConfiguration class], &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWorkspaceOpenConfiguration *object = (__bridge NSWorkspaceOpenConfiguration *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, object.createsNewApplicationInstance, &result);
      assert(err == 0);
    } else {
      bool value;
      if (!bare_app_kit__read_bool(env, argv[1], "createsNewApplicationInstance", &value)) return NULL;

      object.createsNewApplicationInstance = value;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_workspace_open_configuration_arguments(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_type(env, registry, argv[0], "handle", [NSWorkspaceOpenConfiguration class], &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSWorkspaceOpenConfiguration *object = (__bridge NSWorkspaceOpenConfiguration *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_strings(env, object.arguments);
    } else {
      NSArray<NSString *> *arguments;
      if (!bare_app_kit__read_strings(env, argv[1], "arguments", &arguments)) return NULL;

      object.arguments = arguments;
    }
  }

  return result;
}
