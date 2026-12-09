#import <assert.h>
#import <bare.h>
#import <js.h>

#import <AppKit/AppKit.h>

#import "bridging.h"

enum {
  bare_app_kit_menu_event_will_open = 1 << 0,
  bare_app_kit_menu_event_did_close = 1 << 1,
};

@interface BareMenu : NSMenu <NSMenuDelegate, BareEventTarget> {
@public
  js_env_t *env;
  js_ref_t *ctx;
  int32_t mask;
}

@end

@implementation BareMenu

- (void)dealloc {
  int err;

  err = js_delete_reference(env, ctx);
  assert(err == 0);

  [super dealloc];
}

- (int32_t)eventMask {
  return mask;
}

- (void)setEventMask:(int32_t)value {
  mask = value;
}

- (void)menuWillOpen:(NSMenu *)menu {
  if ((mask & bare_app_kit_menu_event_will_open) == 0) return;

  bare_app_kit__emit(env, ctx, "_onwillopen");
}

- (void)menuDidClose:(NSMenu *)menu {
  if ((mask & bare_app_kit_menu_event_did_close) == 0) return;

  bare_app_kit__emit(env, ctx, "_ondidclose");
}

@end

static js_value_t *
bare_app_kit_menu_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  js_value_t *result;

  @autoreleasepool {
    NSString *title;
    if (!bare_app_kit__read_string(env, argv[0], "title", &title)) return NULL;

    BareMenu *handle = [[[BareMenu alloc] initWithTitle:title] autorelease];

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
bare_app_kit_menu_title(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_string(env, menu.title);
    } else {
      NSString *title;
      if (!bare_app_kit__read_string(env, argv[1], "title", &title)) return NULL;

      menu.title = title;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_autoenables_items(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, menu.autoenablesItems, &result);
      assert(err == 0);
    } else {
      bool autoenables_items;
      if (!bare_app_kit__read_bool(env, argv[1], "autoenables_items", &autoenables_items)) return NULL;

      menu.autoenablesItems = autoenables_items;
    }
  }

  return result;
}

static void
bare_app_kit_menu_autoenables_items_typed(js_value_t *receiver, int32_t bare_tag, bool autoenables_items, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSMenu *menu = (NSMenu *) bare_object;

    menu.autoenablesItems = autoenables_items;
  }
}

static js_value_t *
bare_app_kit_menu_minimum_width(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      err = js_create_double(env, menu.minimumWidth, &result);
      assert(err == 0);
    } else {
      double minimum_width;
      if (!bare_app_kit__read_double(env, argv[1], "minimum_width", &minimum_width)) return NULL;

      menu.minimumWidth = minimum_width;
    }
  }

  return result;
}

static void
bare_app_kit_menu_minimum_width_typed(js_value_t *receiver, int32_t bare_tag, double minimum_width, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSMenu *menu = (NSMenu *) bare_object;

    menu.minimumWidth = minimum_width;
  }
}

static js_value_t *
bare_app_kit_menu_shows_state_column(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, menu.showsStateColumn, &result);
      assert(err == 0);
    } else {
      bool shows_state_column;
      if (!bare_app_kit__read_bool(env, argv[1], "shows_state_column", &shows_state_column)) return NULL;

      menu.showsStateColumn = shows_state_column;
    }
  }

  return result;
}

static void
bare_app_kit_menu_shows_state_column_typed(js_value_t *receiver, int32_t bare_tag, bool shows_state_column, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSMenu *menu = (NSMenu *) bare_object;

    menu.showsStateColumn = shows_state_column;
  }
}

static js_value_t *
bare_app_kit_menu_allows_context_menu_plug_ins(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, menu.allowsContextMenuPlugIns, &result);
      assert(err == 0);
    } else {
      bool allows_context_menu_plug_ins;
      if (!bare_app_kit__read_bool(env, argv[1], "allows_context_menu_plug_ins", &allows_context_menu_plug_ins)) return NULL;

      menu.allowsContextMenuPlugIns = allows_context_menu_plug_ins;
    }
  }

  return result;
}

static void
bare_app_kit_menu_allows_context_menu_plug_ins_typed(js_value_t *receiver, int32_t bare_tag, bool allows_context_menu_plug_ins, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    NSMenu *menu = (NSMenu *) bare_object;

    menu.allowsContextMenuPlugIns = allows_context_menu_plug_ins;
  }
}

static js_value_t *
bare_app_kit_menu_size(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    result = bare_app_kit__from_size(env, menu.size);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_size_into(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  uint32_t offset;
  if (!bare_app_kit__read_uint32(env, argv[2], "offset", &offset)) return NULL;

  double *out;

  if (!bare_app_kit__buffer(env, argv[1], offset, 2, &out)) {
    err = js_throw_type_error(env, NULL, "Expected an array buffer with room for 2 doubles");
    assert(err == 0);

    return NULL;
  }

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    __typeof__(menu.size) value = menu.size;

    out[0] = value.width;
    out[1] = value.height;
  }

  return NULL;
}

static void
bare_app_kit_menu_size_into_typed(js_value_t *receiver, int32_t bare_tag, js_value_t *bare_buffer, uint32_t bare_offset, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;

  js_env_t *env;
  err = js_get_typed_callback_info(info, &env, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  double *out;

  if (!bare_app_kit__buffer(env, bare_buffer, bare_offset, 2, &out)) return;

  @autoreleasepool {
    NSMenu *menu = (NSMenu *) bare_object;

    __typeof__(menu.size) value = menu.size;

    out[0] = value.width;
    out[1] = value.height;
  }
}

static js_value_t *
bare_app_kit_menu_highlighted_item(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    result = bare_foundation_bridge(env, registry, menu.highlightedItem);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_supermenu(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, menu.supermenu);
    } else {
      id supermenu;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "supermenu", [NSMenu class], &supermenu)) return NULL;

      menu.supermenu = supermenu;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_font(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, menu.font);
    } else {
      id font;
      if (!bare_app_kit__read_nullable_object(env, registry, argv[1], "font", [NSFont class], &font)) return NULL;

      menu.font = font;
    }
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_number_of_items(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    err = js_create_int32(env, menu.numberOfItems, &result);
    assert(err == 0);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_add_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *item_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "item", [NSMenuItem class], &item_handle) < 0) return NULL;

  NSMenuItem *item = (__bridge NSMenuItem *) item_handle;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu addItem:item];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_insert_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *item_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "item", [NSMenuItem class], &item_handle) < 0) return NULL;

  NSMenuItem *item = (__bridge NSMenuItem *) item_handle;

  int32_t index;
  if (!bare_app_kit__read_int32(env, argv[2], "index", &index)) return NULL;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu insertItem:item atIndex:index];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_remove_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *item_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "item", [NSMenuItem class], &item_handle) < 0) return NULL;

  NSMenuItem *item = (__bridge NSMenuItem *) item_handle;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu removeItem:item];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_remove_item_at_index(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu removeItemAtIndex:index];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_remove_all_items(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu removeAllItems];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_item_at_index(js_env_t *env, js_callback_info_t *info) {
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

  js_value_t *result;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    NSMenuItem *item = [menu itemAtIndex:index];

    result = bare_foundation_bridge(env, registry, item);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_index_of_item(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *item_handle;
  if (bare_foundation_read_type(env, registry, argv[1], "item", [NSMenuItem class], &item_handle) < 0) return NULL;

  NSMenuItem *item = (__bridge NSMenuItem *) item_handle;

  js_value_t *result;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    result = bare_app_kit__from_index(env, [menu indexOfItem:item]);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_pop_up_context_menu(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *menu;
  if (bare_foundation_read_type(env, registry, argv[0], "menu", [NSMenu class], &menu) < 0) return NULL;

  void *event;
  if (bare_foundation_read_type(env, registry, argv[1], "event", [NSEvent class], &event) < 0) return NULL;

  void *view;
  if (bare_foundation_read_type(env, registry, argv[2], "view", [NSView class], &view) < 0) return NULL;

  @autoreleasepool {
    [NSMenu popUpContextMenu:(__bridge NSMenu *) menu withEvent:(__bridge NSEvent *) event forView:(__bridge NSView *) view];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_perform_action_for_item_at_index(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu performActionForItemAtIndex:index];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_cancel_tracking(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu cancelTracking];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_update(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    [menu update];
  }

  return NULL;
}

static js_value_t *
bare_app_kit_menu_index_of_item_with_title(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  NSString *title;
  if (!bare_app_kit__read_string(env, argv[1], "title", &title)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    result = bare_app_kit__from_index(env, [menu indexOfItemWithTitle:title]);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_index_of_item_with_tag(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  int32_t tag;
  if (!bare_app_kit__read_int32(env, argv[1], "tag", &tag)) return NULL;

  js_value_t *result;

  @autoreleasepool {
    NSMenu *menu = (__bridge NSMenu *) handle;

    result = bare_app_kit__from_index(env, [menu indexOfItemWithTag:tag]);
  }

  return result;
}

static js_value_t *
bare_app_kit_menu_items(js_env_t *env, js_callback_info_t *info) {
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
    NSMenu *menu = (__bridge NSMenu *) handle;

    if (argc == 1) {
      result = bare_app_kit__from_objects(env, registry, menu.itemArray);
    } else {
      NSArray *item_array;
      if (!bare_app_kit__read_objects(env, registry, argv[1], "itemArray", [NSMenuItem class], &item_array)) return NULL;

      menu.itemArray = item_array;
    }
  }

  return result;
}
