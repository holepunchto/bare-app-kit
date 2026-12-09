#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_toolbar_event_will_add_item = 1 << 0,
  bare_app_kit_toolbar_event_did_remove_item = 1 << 1,
};

// The toolbar is its own delegate, and asks its wrapper for the answers set in
// JavaScript.
@interface BareToolbar : NSToolbar <NSToolbarDelegate, BareEventTarget> {
@public
  bare_foundation_registry_t *registry;
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@implementation BareToolbar

- (int32_t)eventMask {
  return mask;
}

- (void)setEventMask:(int32_t)value {
  mask = value;
}

- (void)dealloc {
  int err;

  err = js_delete_reference(env, ctx);
  assert(err == 0);

  [super dealloc];
}

- (NSToolbarItem *)toolbar:(NSToolbar *)toolbar itemForItemIdentifier:(NSToolbarItemIdentifier)identifier willBeInsertedIntoToolbar:(BOOL)flag {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  NSToolbarItem *item = nil;

  js_value_t *argv[2];

  argv[0] = bare_app_kit__from_string(env, identifier);

  err = js_get_boolean(env, flag, &argv[1]);
  assert(err == 0);

  js_value_t *result;
  id answer;
  if (bare_app_kit__answer(env, ctx, "_itemforitemidentifier", 2, argv, &result) && bare_app_kit__answered(env, bare_app_kit__read_nullable_object(env, registry, result, "itemForItemIdentifier", [NSToolbarItem class], &answer))) {
    item = answer;
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return [[item retain] autorelease];
}

- (NSArray<NSToolbarItemIdentifier> *)bareAnswerIdentifiers:(const char *)name {
  int err;

  js_handle_scope_t *scope;
  err = js_open_handle_scope(env, &scope);
  assert(err == 0);

  NSArray<NSToolbarItemIdentifier> *identifiers = @[];

  js_value_t *result;
  if (bare_app_kit__answer(env, ctx, name, 0, NULL, &result)) {
    NSArray<NSString *> *strings;

    if (bare_app_kit__settle(env, bare_app_kit__read_strings(env, result, name, &strings) ? 0 : -1)) {
      identifiers = strings;
    }
  }

  err = js_close_handle_scope(env, scope);
  assert(err == 0);

  return identifiers;
}

- (NSArray<NSToolbarItemIdentifier> *)toolbarAllowedItemIdentifiers:(NSToolbar *)toolbar {
  return [self bareAnswerIdentifiers:"_alloweditemidentifiers"];
}

- (NSArray<NSToolbarItemIdentifier> *)toolbarDefaultItemIdentifiers:(NSToolbar *)toolbar {
  return [self bareAnswerIdentifiers:"_defaultitemidentifiers"];
}

- (void)toolbarWillAddItem:(NSNotification *)notification {
  if (mask & bare_app_kit_toolbar_event_will_add_item) bare_app_kit__emit(env, ctx, "_onwilladditem");
}

- (void)toolbarDidRemoveItem:(NSNotification *)notification {
  if (mask & bare_app_kit_toolbar_event_did_remove_item) bare_app_kit__emit(env, ctx, "_ondidremoveitem");
}

@end

static js_value_t *
bare_app_kit_toolbar_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  js_value_t *result;

  @autoreleasepool {
    NSString *identifier;
    if (!bare_app_kit__read_string(env, argv[0], "identifier", &identifier)) return NULL;

    BareToolbar *handle = [[[BareToolbar alloc] initWithIdentifier:identifier] autorelease];

    handle->registry = registry;

    result = bare_foundation_bridge(env, registry, handle);

    handle->env = env;

    // Weak, so the native object does not keep its own wrapper alive. Events
    // are dropped once the wrapper is collected.
    err = js_create_reference(env, argv[1], 0, &handle->ctx);
    assert(err == 0);

    [handle setDelegate:handle];
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_identifier(js_env_t *env, js_callback_info_t *info) {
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
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    result = bare_app_kit__from_string(env, toolbar.identifier);
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_display_mode(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    if (argc == 1) {
      err = js_create_int32(env, toolbar.displayMode, &result);
      assert(err == 0);
    } else {
      int32_t display_mode;
      if (!bare_app_kit__read_int32(env, argv[1], "display_mode", &display_mode)) return NULL;

      toolbar.displayMode = display_mode;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_selected_item_identifier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, toolbar.selectedItemIdentifier);
    } else {
      NSString *selected_item_identifier;
      if (!bare_app_kit__read_nullable_string(env, argv[1], "selectedItemIdentifier", &selected_item_identifier)) return NULL;

      toolbar.selectedItemIdentifier = selected_item_identifier;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_centered_item_identifiers(js_env_t *env, js_callback_info_t *info) {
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
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    result = bare_app_kit__from_strings(env, (NSArray<NSString *> *) [toolbar.centeredItemIdentifiers allObjects]);
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_visible(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, toolbar.visible, &result);
      assert(err == 0);
    } else {
      bool visible;
      if (!bare_app_kit__read_bool(env, argv[1], "visible", &visible)) return NULL;

      toolbar.visible = visible;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_allows_user_customization(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, toolbar.allowsUserCustomization, &result);
      assert(err == 0);
    } else {
      bool allows_user_customization;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_user_customization", &allows_user_customization)) return NULL;

      toolbar.allowsUserCustomization = allows_user_customization;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_allows_extension_items(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, toolbar.allowsExtensionItems, &result);
      assert(err == 0);
    } else {
      bool allows_extension_items;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_extension_items", &allows_extension_items)) return NULL;

      toolbar.allowsExtensionItems = allows_extension_items;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_autosaves_configuration(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, toolbar.autosavesConfiguration, &result);
      assert(err == 0);
    } else {
      bool autosaves_configuration;
      if (!bare_app_kit__read_bool(env, argv[1], "autosaves_configuration", &autosaves_configuration)) return NULL;

      toolbar.autosavesConfiguration = autosaves_configuration;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_customization_palette_is_running(js_env_t *env, js_callback_info_t *info) {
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
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    err = js_get_boolean(env, toolbar.customizationPaletteIsRunning, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_toolbar_insert_item_with_item_identifier(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *identifier;
  if (!bare_app_kit__read_string(env, argv[1], "identifier", &identifier)) return NULL;

  int32_t index;
  if (!bare_app_kit__read_int32(env, argv[2], "index", &index)) return NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    [toolbar insertItemWithItemIdentifier:identifier atIndex:index];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_toolbar_remove_item_at_index(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t index;
  if (!bare_app_kit__read_int32(env, argv[1], "index", &index)) return NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    [toolbar removeItemAtIndex:index];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_toolbar_run_customization_palette(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    [toolbar runCustomizationPalette:nil];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_toolbar_validate_visible_items(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    [toolbar validateVisibleItems];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_toolbar_set_centered_item_identifiers(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSArray<NSString *> *identifiers;
  if (!bare_app_kit__read_strings(env, argv[1], "identifiers", &identifiers)) return NULL;

  @autoreleasepool {
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    [toolbar setCenteredItemIdentifiers:[NSSet setWithArray:identifiers]];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_toolbar_items(js_env_t *env, js_callback_info_t *info) {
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
    NSToolbar *toolbar = (__bridge NSToolbar *) handle;

    result = bare_app_kit__from_objects(env, registry, toolbar.items);
  }

  return result;
}
